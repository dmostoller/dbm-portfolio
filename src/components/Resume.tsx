"use client";

import { FC, useState } from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";

const Resume: FC = () => {
  const [hoveredOption, setHoveredOption] = useState<number | null>(null);

  const openResume = () => {
    window.open("/resume.pdf", "_blank");
  };

  return (
    <div className="bg-terminal-color font-dos min-h-screen max-w-5xl mx-auto p-4">
      <motion.div
        className="space-y-8 px-6"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        <motion.div className="mb-4" variants={staggerItem}>
          <motion.div
            className="mb-6 text-[var(--theme-highlight)] font-semibold font-display text-lg text-glow"
            variants={fadeInUp}
          >
            C:\{">"} Select viewing option:
          </motion.div>

          <motion.div className="mb-4" variants={staggerItem}>
            <motion.button
              onClick={openResume}
              onMouseEnter={() => setHoveredOption(1)}
              onMouseLeave={() => setHoveredOption(null)}
              className={`inline-block px-6 py-3 transition-all duration-200 border border-transparent ${
                hoveredOption === 1
                  ? "bg-[var(--button-bg)]/50 border-[var(--terminal-color)]/30 text-glow"
                  : "hover:bg-[var(--button-bg)]/50"
              }`}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="text-[var(--theme-highlight)]">{hoveredOption === 1 ? "►" : " "}</span> [1] VIEW RESUME IN BROWSER
            </motion.button>
          </motion.div>

          <motion.div className="mb-4" variants={staggerItem}>
            <motion.a
              href="/resume.pdf"
              download
              onMouseEnter={() => setHoveredOption(2)}
              onMouseLeave={() => setHoveredOption(null)}
              className={`inline-block px-6 py-3 transition-all duration-200 border border-transparent ${
                hoveredOption === 2
                  ? "bg-[var(--button-bg)]/50 border-[var(--terminal-color)]/30 text-glow"
                  : "hover:bg-[var(--button-bg)]/50"
              }`}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="text-[var(--theme-highlight)]">{hoveredOption === 2 ? "►" : " "}</span> [2] DOWNLOAD RESUME PDF
            </motion.a>
          </motion.div>

          <motion.div
            className="mt-8 text-[var(--terminal-color)]/50 text-sm"
            variants={staggerItem}
          >
            Use keyboard: Press 1 or 2 to select
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Resume;
