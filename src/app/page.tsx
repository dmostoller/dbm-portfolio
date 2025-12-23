"use client";
import React, { useState, JSX } from "react";
import CommandPrompt from "@/components/CommandPrompt";
import DosWindow from "@/components/DosWindow";
import { projects } from "@/data/projects";
import RocketAnimation from "@/components/RocketAnimation";

const WELCOME_MESSAGE = (
  <>
    Welcome to my{" "}
    <span className="text-[var(--theme-highlight)] phosphor-bloom">
      software engineering portfolio
    </span>
    {"\nType 'help' for available commands"}
  </>
);

export default function Home() {
  const [output, setOutput] = useState<(string | JSX.Element)[]>([
    WELCOME_MESSAGE,
  ]);

  const handleCommand = (command: string) => {
    if (command === "clear") {
      setOutput([WELCOME_MESSAGE]);
    } else if (command === "dir") {
      setOutput((prev) => [
        ...prev,
        "Directory of C:\\PROJECTS",
        "------------------------",
        "",
        ...projects.map(
          (p) => `${p.title.padEnd(30)} <DIR>          ${p.stack.join(", ")}`,
        ),
        "",
        `${projects.length} Project(s)`,
      ]);
    } else {
      setOutput((prev) => [...prev, command]);
    }
  };

  return (
    <main className="font-dos min-h-screen px-4 lg:px-8">
      {/* Desktop layout with asymmetric positioning */}
      <div className="relative max-w-5xl mx-auto pt-8 lg:pt-16">
        {/* Terminal Window */}
        <div className="boot-in">
          <DosWindow
            title="TERMINAL.EXE"
            showStatusBar
            statusText="Ready | C:\PORTFOLIO\"
            className="max-w-4xl mx-auto lg:mx-0"
          >
            {/* Terminal Output */}
            <div className="space-y-3 mb-4 max-h-[50vh] overflow-y-auto boot-stagger">
              {output.map((line, i) => (
                <div
                  key={i}
                  className="font-dos whitespace-pre-wrap phosphor-glow leading-relaxed pl-2 border-l-2 border-transparent hover:border-[var(--theme-highlight)] transition-colors"
                >
                  {line}
                </div>
              ))}
            </div>

            {/* Command Input */}
            <CommandPrompt onCommand={handleCommand} />
          </DosWindow>
        </div>

        {/* Rocket - Asymmetric on large screens */}
        <div className="mt-12 lg:mt-0 lg:absolute lg:bottom-0 lg:right-0 xl:-right-8 flex justify-center lg:justify-end">
          <RocketAnimation />
        </div>
      </div>
    </main>
  );
}
