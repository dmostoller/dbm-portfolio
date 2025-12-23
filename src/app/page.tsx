"use client";
import React, { useState, JSX } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CommandPrompt from "@/components/CommandPrompt";
import { projects } from "@/data/projects";
import RocketAnimation from "@/components/RocketAnimation";
import { staggerContainer, staggerItem, fadeInUp } from "@/lib/animations";

const WELCOME_MESSAGE = (
  <>
    Welcome to my{" "}
    <span className="text-[var(--theme-highlight)] text-glow">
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
    <main className="bg-terminal-color font-dos min-h-screen max-w-3xl mx-auto p-4">
      <motion.div
        className="space-y-4 mb-8 mt-28"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        <AnimatePresence mode="popLayout">
          {output.map((line, i) => (
            <motion.div
              key={`output-${i}-${typeof line === 'string' ? line.slice(0, 10) : 'jsx'}`}
              className="font-dos whitespace-pre-wrap"
              variants={staggerItem}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -10 }}
              layout
            >
              {line}
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
      >
        <CommandPrompt onCommand={handleCommand} />
      </motion.div>
      <motion.div
        className="text-center mt-16"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.4 }}
      >
        <RocketAnimation />
      </motion.div>
    </main>
  );
}
