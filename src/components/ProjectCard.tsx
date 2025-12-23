"use client";

import { motion } from "framer-motion";
import { Project } from "@/data/projects";

type ProjectCardProps = Project;

const ProjectCard = ({
  title,
  description,
  stack,
  links,
}: ProjectCardProps) => {
  return (
    <motion.div
      className="border border-[var(--terminal-color)]/30 p-5 mb-4 bg-[var(--theme-bg)]/50 backdrop-blur-sm transition-all duration-300 hover:border-[var(--terminal-color)]/60 hover:shadow-glow-sm group"
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      <div className="mb-3 font-semibold font-display text-lg group-hover:text-glow transition-all duration-200">
        └─► {title}
      </div>
      <div className="mb-4">
        <p className="text-[var(--terminal-color)]/70 leading-relaxed">{description}</p>
        <div className="flex flex-wrap gap-2 mt-3">
          {stack.map((tech, index) => (
            <span
              key={index}
              className="bg-[var(--button-bg)]/60 backdrop-blur-sm text-terminal-color px-2.5 py-1 text-sm border border-[var(--terminal-color)]/10 transition-all duration-200 hover:border-[var(--terminal-color)]/30 hover:bg-[var(--button-bg)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
      <div className="flex gap-4">
        {links.github && (
          <motion.a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:bg-[var(--button-bg)]/50 hover-glow px-4 py-2 transition-all duration-200 border border-transparent hover:border-[var(--terminal-color)]/30"
            whileTap={{ scale: 0.98 }}
          >
            [SOURCE]
          </motion.a>
        )}
        {links.demo && (
          <motion.a
            href={links.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:bg-[var(--button-bg)]/50 hover-glow px-4 py-2 transition-all duration-200 border border-transparent hover:border-[var(--terminal-color)]/30"
            whileTap={{ scale: 0.98 }}
          >
            [WEBSITE]
          </motion.a>
        )}
      </div>
    </motion.div>
  );
};

export default ProjectCard;
