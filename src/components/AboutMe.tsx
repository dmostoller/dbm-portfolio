"use client";
import { useState } from "react";
import Image from "next/image";
import { FC } from "react";
import Email from "./Email";
import DosWindow from "./DosWindow";

const skillCategories = [
  {
    name: "FRONTEND",
    skills: ["TypeScript/JavaScript", "React.js/Next.js", "Tailwind CSS"],
  },
  {
    name: "BACKEND",
    skills: ["Python/Django/Flask", "Node.js/Prisma", "REST APIs/GraphQL"],
  },
  {
    name: "DATA",
    skills: ["PostgreSQL/SQLite", "Redis", "Prisma ORM"],
  },
  {
    name: "DEVOPS",
    skills: ["AWS/Cloud", "CI/CD", "Git/GitHub"],
  },
];

const AboutMe: FC = () => {
  const [showBikePhoto, setShowBikePhoto] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);

  return (
    <section className="max-w-6xl mx-auto px-4 lg:px-8 font-dos">
      {/* Three-column layout on large screens */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Left sidebar - Stats */}
        <aside className="lg:col-span-3 order-2 lg:order-1 boot-in" style={{ animationDelay: "100ms" }}>
          <DosWindow title="STATS.DAT" variant="compact">
            <div className="space-y-4">
              <div>
                <div className="text-xs text-[var(--terminal-color)]/60">
                  LOCATION
                </div>
                <div className="font-bold">Philadelphia, PA</div>
              </div>
              <div>
                <div className="text-xs text-[var(--terminal-color)]/60">
                  ROLE
                </div>
                <div className="font-bold">Full-Stack Engineer</div>
              </div>
              <div>
                <div className="text-xs text-[var(--terminal-color)]/60">
                  STATUS
                </div>
                <div className="font-bold text-green-500 flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  AVAILABLE
                </div>
              </div>
              <div className="border-t border-[var(--terminal-color)]/30 pt-4">
                <div className="text-xs text-[var(--terminal-color)]/60 mb-2">
                  EMPLOYER
                </div>
                <a
                  href="https://corporate.comcast.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="dos-button text-sm inline-block"
                >
                  [COMCAST]
                </a>
              </div>
              <div className="border-t border-[var(--terminal-color)]/30 pt-4">
                <div className="text-xs text-[var(--terminal-color)]/60 mb-2">
                  EDUCATION
                </div>
                <div className="text-sm space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[var(--theme-highlight)]">[EDU]</span>
                    Wesleyan University
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[var(--theme-highlight)]">[EDU]</span>
                    Flatiron School
                  </div>
                </div>
              </div>
            </div>
          </DosWindow>
        </aside>

        {/* Main content - Photo & Bio */}
        <main className="lg:col-span-6 order-1 lg:order-2 boot-in">
          <DosWindow title="ABOUT.TXT" showStatusBar statusText="README">
            {/* Photo with scanline overlay */}
            <div className="relative h-[350px] lg:h-[400px] w-full mb-6 overflow-hidden">
              <Image
                src={showBikePhoto ? "/images/bike.jpg" : "/images/headshot.png"}
                alt={showBikePhoto ? "David on bike" : "David Mostoller"}
                fill
                className="object-cover"
                priority
              />
              {/* Scanline overlay on photo */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px)",
                }}
              />
            </div>

            {/* Bio */}
            <div className="space-y-4 leading-relaxed">
              <p>
                I&apos;m a{" "}
                <span className="text-[var(--theme-highlight)] phosphor-bloom">
                  full-stack software engineer
                </span>{" "}
                who believes that the design of impactful web technologies
                emerges from iterative, team collaborations. I&apos;m currently
                building with TypeScript, React, Next.js, and Python.
              </p>
              <p>
                I have a background in audio engineering and music technology,
                and perform under the name{" "}
                <a
                  href="https://superluminalpsy.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--theme-highlight)] terminal-link-underline"
                >
                  Kabayun
                </a>{" "}
                in my free time.
              </p>
              <p>
                When at home in Philly, I am often on my{" "}
                <span
                  className="text-[var(--theme-highlight)] cursor-pointer phosphor-glow"
                  onMouseEnter={() => setShowBikePhoto(true)}
                  onMouseLeave={() => setShowBikePhoto(false)}
                >
                  bicycle
                </span>{" "}
                or reading a sci-fi novel. Get in{" "}
                <button
                  className="text-[var(--theme-highlight)] terminal-link-underline cursor-pointer"
                  onClick={() => setShowEmailModal(true)}
                >
                  touch
                </button>
                .
              </p>
            </div>
          </DosWindow>
        </main>

        {/* Right sidebar - Skills */}
        <aside className="lg:col-span-3 order-3 boot-in" style={{ animationDelay: "200ms" }}>
          {/* Pull quote */}
          <div className="mb-6 p-4 border-l-4 border-[var(--theme-highlight)] bg-[var(--button-bg)]/30">
            <blockquote className="italic text-sm leading-relaxed text-[var(--terminal-color)]/80">
              &ldquo;The design of impactful web technologies emerges from
              iterative, team collaborations.&rdquo;
            </blockquote>
          </div>

          <DosWindow title="SKILLS.EXE" variant="compact">
            <div className="space-y-4">
              {skillCategories.map((category) => (
                <div key={category.name}>
                  <div className="text-[var(--theme-highlight)] font-bold text-sm mb-2">
                    [{category.name}]
                  </div>
                  <ul className="space-y-1">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="text-sm flex items-center gap-2 hover:text-[var(--theme-highlight)] transition-colors"
                      >
                        <span className="text-[var(--theme-highlight)]">►</span>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </DosWindow>
        </aside>
      </div>

      {/* Email Modal */}
      <Email isOpen={showEmailModal} onClose={() => setShowEmailModal(false)} />
    </section>
  );
};

export default AboutMe;
