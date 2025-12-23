"use client";
import { useState, useEffect } from "react";
import Loading from "./Loading";
import Error from "./Error";
import DosWindow from "./DosWindow";
import { useParticles } from "@/context/ParticleContext";

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date
    .toLocaleDateString("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "2-digit",
    })
    .replace(/\//g, "-");
};

const truncateTitle = (title: string, maxLen: number = 50): string => {
  if (title.length <= maxLen) return title;
  return title.substring(0, maxLen - 3) + "...";
};

interface FeedItem {
  title: string;
  link: string;
  description: string;
  pubDate: string;
}

const BlogFeed = () => {
  const [feedItems, setFeedItems] = useState<FeedItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { setShowParticles } = useParticles();

  useEffect(() => {
    const fetchFeed = async () => {
      try {
        const API_KEY = process.env.NEXT_PUBLIC_RSS2JSON_API_KEY || "";
        const response = await fetch(
          `https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@dmostoller&api_key=${API_KEY}`,
        );

        if (!response.ok) setError("Failed to fetch blog feed");
        const data = await response.json();

        const getExcerpt = (html: string) => {
          const div = document.createElement("div");
          div.innerHTML = html;
          const firstP = div.querySelector("p");
          return firstP
            ? firstP.innerHTML
                .replace(/&nbsp;/g, " ")
                .replace(/\s+/g, " ")
                .trim()
            : "";
        };

        const feedData = data.items.map((item: FeedItem) => ({
          title: item.title,
          link: item.link,
          description: getExcerpt(item.description),
          pubDate: item.pubDate,
        }));

        setFeedItems(feedData);
        setIsLoading(false);
      } catch (err) {
        setError("Failed to fetch blog feed" + err);
        setIsLoading(false);
      }
    };

    fetchFeed();
  }, []);

  useEffect(() => {
    setShowParticles(false);
    return () => setShowParticles(true); 
  }, [setShowParticles]);

  if (isLoading) return <Loading message="Fetching blog posts..." />;
  if (error) return <Error message={error} code="FEED_ERR" />;

  return (
    <div className="font-dos max-w-5xl mx-auto px-4 lg:px-8">
      <div className="boot-in">
        <DosWindow
          title="BLOG.DIRECTORY"
          showStatusBar
          statusText={`${feedItems.length} file(s) | Path: C:\\BLOG\\`}
        >
          {/* File manager toolbar */}
          <div className="flex items-center gap-4 border-b border-[var(--terminal-color)]/40 pb-2 mb-4 text-xs text-[var(--terminal-color)]/60">
            <span>[F1] Help</span>
            <span>[F3] View</span>
            <span>[F5] Refresh</span>
            <span className="ml-auto hidden sm:block">
              Volume: PORTFOLIO | Dir: WRITINGS
            </span>
          </div>

          {/* File listing header */}
          <div className="hidden sm:grid sm:grid-cols-12 gap-2 text-xs font-bold border-b border-[var(--terminal-color)] pb-2 mb-2 bg-[var(--terminal-color)] text-[var(--theme-bg)] px-2 py-1 -mx-4">
            <span className="col-span-7 pl-2">FILENAME</span>
            <span className="col-span-3">DATE</span>
            <span className="col-span-2 text-right pr-2">TYPE</span>
          </div>

          {/* File listing */}
          <div className="space-y-0">
            {feedItems.map((item, index) => (
              <a
                key={index}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="file-row text-left grid grid-cols-1 sm:grid-cols-12 gap-2 items-center cursor-pointer group"
              >
                <span className="sm:col-span-7 flex items-center gap-2 truncate">
                  <span className="text-[var(--theme-highlight)] group-hover:phosphor-bloom transition-all">
                    [TXT]
                  </span>
                  <span className="truncate group-hover:phosphor-glow transition-all">
                    {truncateTitle(item.title)}
                  </span>
                </span>
                <span className="sm:col-span-3 text-sm text-[var(--terminal-color)]/70">
                  {formatDate(item.pubDate)}
                </span>
                <span className="sm:col-span-2 text-right text-sm text-[var(--terminal-color)]/50 hidden sm:block">
                  &lt;ARTICLE&gt;
                </span>
              </a>
            ))}
          </div>
        </DosWindow>
      </div>

      {/* Footer with link to Medium */}
      <div
        className="mt-6 text-center boot-in"
        style={{ animationDelay: "200ms" }}
      >
        <a
          href="https://medium.com/@dmostoller"
          target="_blank"
          rel="noopener noreferrer"
          className="dos-button inline-block"
        >
          [OPEN MEDIUM.EXE]
        </a>
      </div>
    </div>
  );
};

export default BlogFeed;
