"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Loading from "./Loading";
import Error from "./Error";
import { useParticles } from "@/context/ParticleContext";
import { staggerContainer, staggerItem, fadeInUp } from "@/lib/animations";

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
    <div className="bg-terminal-color font-dos min-h-screen max-w-5xl mx-auto p-4">
      <motion.div
        className="text-left font-semibold text-lg"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
      >
        <div className="ascii-border mb-6 text-[var(--theme-highlight)] text-glow">
          C:\{">"} BLOG.DIRECTORY
        </div>
      </motion.div>
      <motion.div
        className="space-y-8 px-0 md:px-6"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        {feedItems.map((item, index) => (
          <motion.div
            key={index}
            className="mb-8 pb-6 border-b border-[var(--terminal-color)]/30 group"
            variants={staggerItem}
          >
            <div className="mb-2 text-[var(--terminal-color)]/60">
              <span className="inline-block bg-[var(--button-bg)]/40 px-2 py-0.5 text-sm">
                └─► {new Date(item.pubDate).toLocaleDateString()}
              </span>
            </div>
            <div className="mb-4 font-semibold font-display text-lg group-hover:text-glow transition-all duration-200">
              C:\{">"}{item.title}
            </div>
            <div className="mb-4 leading-relaxed text-[var(--terminal-color)]/80">
              {item.description}
            </div>
            <motion.a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-4 py-2 hover:bg-[var(--button-bg)]/50 hover-glow transition-all duration-200 border border-transparent hover:border-[var(--terminal-color)]/30"
              whileTap={{ scale: 0.98 }}
            >
              [READ MORE]
            </motion.a>
          </motion.div>
        ))}
      </motion.div>
      <motion.div
        className="mt-10 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <motion.a
          href="https://medium.com/@dmostoller"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-6 py-3 hover:bg-[var(--button-bg)]/50 hover-glow transition-all duration-200 border border-[var(--terminal-color)]/30 hover:border-[var(--terminal-color)]/60"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          [READ MORE ON MY MEDIUM PAGE]
        </motion.a>
      </motion.div>
    </div>
  );
};

export default BlogFeed;
