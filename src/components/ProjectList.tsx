"use client";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import { useParticles } from "@/context/ParticleContext";
import { staggerContainer, staggerItem, fadeInUp } from "@/lib/animations";

const ProjectList = () => {
  const { setShowParticles } = useParticles();

  useEffect(() => {
    setShowParticles(false);
    return () => setShowParticles(true);
  }, [setShowParticles]);

  return (
    <div className="bg-terminal-color font-dos max-w-5xl mx-auto p-4">
      <motion.div
        className="ascii-border mb-6 text-left font-bold text-lg text-[var(--theme-highlight)] text-glow"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
      >
        C:\{">"}  PROJECTS.DIRECTORY
      </motion.div>
      <motion.div
        className="grid gap-4 md:grid-cols-2 px-0 md:px-2"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        {projects.map((project) => (
          <motion.div key={project.id} variants={staggerItem}>
            <ProjectCard {...project} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default ProjectList;
