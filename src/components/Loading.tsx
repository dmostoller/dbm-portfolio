"use client";

import { FC, useState, useEffect } from "react";
import { motion } from "framer-motion";

interface LoadingProps {
  message?: string;
}

const spinnerFrames = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
const blockFrames = ["▖", "▘", "▝", "▗"];

const Loading: FC<LoadingProps> = ({ message = "Loading..." }) => {
  const [frame, setFrame] = useState(0);
  const [dots, setDots] = useState("");

  useEffect(() => {
    const spinnerInterval = setInterval(() => {
      setFrame((prev) => (prev + 1) % spinnerFrames.length);
    }, 80);

    const dotsInterval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
    }, 400);

    return () => {
      clearInterval(spinnerInterval);
      clearInterval(dotsInterval);
    };
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-terminal-color p-4">
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="text-[var(--terminal-color)] text-3xl font-dos mb-4 text-glow">
          {spinnerFrames[frame]}
        </div>
        <div className="text-[var(--terminal-color)] text-lg font-dos">
          <span className="text-[var(--theme-highlight)]">C:\{">"}</span>{" "}
          {message.replace("...", "")}
          <span className="inline-block w-8 text-left">{dots}</span>
        </div>
        <motion.div
          className="mt-4 flex justify-center gap-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {[0, 1, 2, 3].map((i) => (
            <motion.span
              key={i}
              className="text-[var(--terminal-color)]/40 text-xs"
              animate={{
                opacity: [0.3, 1, 0.3],
                scale: [0.8, 1, 0.8],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.15,
              }}
            >
              {blockFrames[i]}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Loading;
