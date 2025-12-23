"use client";

import { FC, useState, useEffect } from "react";

interface LoadingProps {
  message?: string;
}

const SPINNER_FRAMES = ["|", "/", "-", "\\"];

const Loading: FC<LoadingProps> = ({ message = "Loading" }) => {
  const [progress, setProgress] = useState(0);
  const [spinnerFrame, setSpinnerFrame] = useState(0);
  const [dots, setDots] = useState("");

  useEffect(() => {
    // Progress bar animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + Math.random() * 15;
      });
    }, 200);

    // Spinner animation
    const spinnerInterval = setInterval(() => {
      setSpinnerFrame((prev) => (prev + 1) % SPINNER_FRAMES.length);
    }, 150);

    // Dots animation
    const dotsInterval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
    }, 400);

    return () => {
      clearInterval(progressInterval);
      clearInterval(spinnerInterval);
      clearInterval(dotsInterval);
    };
  }, []);

  const progressBlocks = Math.floor(Math.min(progress, 100) / 10);
  const progressBar = "█".repeat(progressBlocks) + "░".repeat(10 - progressBlocks);
  const progressPercent = Math.min(Math.floor(progress), 100);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--theme-bg)] p-4">
      <div className="text-center font-dos space-y-4">
        {/* Spinner and message */}
        <div className="text-[var(--terminal-color)] text-xl phosphor-glow">
          <span className="inline-block w-4">{SPINNER_FRAMES[spinnerFrame]}</span>{" "}
          {message}
          {dots}
        </div>

        {/* Progress bar */}
        <div className="text-[var(--terminal-color)]">
          <div className="text-sm mb-1">[{progressBar}]</div>
          <div className="text-xs opacity-70">{progressPercent}% complete</div>
        </div>

        {/* Please wait message */}
        <div className="text-[var(--terminal-color)]/50 text-sm animate-pulse">
          Please wait...
        </div>
      </div>
    </div>
  );
};

export default Loading;
