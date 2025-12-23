"use client";

import { FC } from "react";
import DosWindow from "./DosWindow";

const Resume: FC = () => {
  const openResume = () => {
    window.open("/resume.pdf", "_blank");
  };

  return (
    <div className="font-dos max-w-4xl mx-auto px-4 lg:px-8">
      <div className="boot-in">
        <DosWindow
          title="RESUME.PDF"
          showStatusBar
          statusText="David Mostoller | Software Engineer"
        >
          {/* ASCII Art Header */}
          <div className="text-center mb-8">
            <pre className="text-[var(--theme-highlight)] text-xs sm:text-sm inline-block">
              {`
╔═══════════════════════════════════════╗
║         DAVID MOSTOLLER               ║
║      FULL-STACK ENGINEER              ║
║           RESUME v2.0                 ║
╚═══════════════════════════════════════╝
              `}
            </pre>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <button
              onClick={openResume}
              className="flex items-center justify-center gap-4 p-6 border-2 border-[var(--terminal-color)] hover:bg-[var(--button-bg)] transition-all group"
            >
              <span className="text-2xl text-[var(--theme-highlight)] group-hover:phosphor-bloom">
                [1]
              </span>
              <span className="text-left">
                <span className="block font-bold">VIEW IN BROWSER</span>
                <span className="text-sm opacity-70">Opens in new tab</span>
              </span>
            </button>

            <a
              href="/resume.pdf"
              download
              className="flex items-center justify-center gap-4 p-6 border-2 border-[var(--terminal-color)] hover:bg-[var(--button-bg)] transition-all group"
            >
              <span className="text-2xl text-[var(--theme-highlight)] group-hover:phosphor-bloom">
                [2]
              </span>
              <span className="text-left">
                <span className="block font-bold">DOWNLOAD PDF</span>
                <span className="text-sm opacity-70">Save to device</span>
              </span>
            </a>
          </div>

          {/* Quick Summary */}
          <div className="border-t border-[var(--terminal-color)]/40 pt-6">
            <div className="text-sm text-[var(--terminal-color)]/60 mb-4">
              {">"} QUICK SUMMARY
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="text-[var(--theme-highlight)] font-bold mb-2">
                  [EXPERIENCE]
                </div>
                <div className="text-sm space-y-1">
                  <div>► Software Engineer @ Comcast</div>
                  <div className="opacity-70">Full-stack development</div>
                </div>
              </div>
              <div>
                <div className="text-[var(--theme-highlight)] font-bold mb-2">
                  [STACK]
                </div>
                <div className="text-sm space-y-1">
                  <div>► TypeScript, React, Python</div>
                  <div className="opacity-70">AWS, Node.js, PostgreSQL</div>
                </div>
              </div>
              <div>
                <div className="text-[var(--theme-highlight)] font-bold mb-2">
                  [EDUCATION]
                </div>
                <div className="text-sm space-y-1">
                  <div>► Wesleyan University</div>
                  <div className="opacity-70">Flatiron School</div>
                </div>
              </div>
            </div>
          </div>
        </DosWindow>
      </div>
    </div>
  );
};

export default Resume;
