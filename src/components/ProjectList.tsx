"use client";
import { useEffect } from "react";
import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import DosWindow from "./DosWindow";
import { useParticles } from "@/context/ParticleContext";

const ProjectList = () => {
  const { setShowParticles } = useParticles();

  useEffect(() => {
    setShowParticles(false);
    return () => setShowParticles(true);
  }, [setShowParticles]);

  const [featuredProject, ...remainingProjects] = projects;

  return (
    <div className="font-dos max-w-6xl mx-auto px-4 lg:px-8">
      {/* Directory Header */}
      <div className="mb-6 boot-in">
        <div className="text-[var(--theme-highlight)] font-bold text-lg phosphor-glow">
          C:\&gt; DIR PROJECTS /W
        </div>
        <div className="text-sm text-[var(--terminal-color)]/60 mt-1">
          {projects.length} project(s) found
        </div>
      </div>

      {/* Featured Project Hero */}
      <div className="mb-8 boot-in" style={{ animationDelay: "100ms" }}>
        <DosWindow
          title={`${featuredProject.title.toUpperCase()}.EXE`}
          showStatusBar
          statusText="Featured Project"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-xl font-bold phosphor-bloom flex items-center gap-2">
                <span className="text-[var(--theme-highlight)]">★</span>
                {featuredProject.title}
              </h3>
              <p className="text-[var(--terminal-color)]/80 leading-relaxed">
                {featuredProject.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {featuredProject.stack.map((tech, idx) => (
                  <span key={idx} className="tech-badge">
                    [{tech}]
                  </span>
                ))}
              </div>
              <div className="flex gap-3 pt-2">
                {featuredProject.links.github && (
                  <a
                    href={featuredProject.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dos-button"
                  >
                    [SOURCE]
                  </a>
                )}
                {featuredProject.links.demo && (
                  <a
                    href={featuredProject.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dos-button"
                  >
                    [LAUNCH]
                  </a>
                )}
              </div>
            </div>
            <div className="border border-[var(--terminal-color)]/30 p-4 flex items-center justify-center bg-[var(--button-bg)]/20">
              <pre className="text-xs text-[var(--terminal-color)]/50 text-center">
                {`
+---------------------------+
|                           |
|    ■ ■ ■  PREVIEW  ■ ■ ■  |
|                           |
|     ${featuredProject.stack[0] || "PROJECT"}
|                           |
+---------------------------+
                `}
              </pre>
            </div>
          </div>
        </DosWindow>
      </div>

      {/* Staggered Grid for Remaining Projects */}
      <div
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 boot-stagger"
        style={{ animationDelay: "200ms" }}
      >
        {remainingProjects.map((project, idx) => (
          <div
            key={project.id}
            className={`boot-in ${
              idx % 5 === 0 && idx !== 0 ? "md:col-span-2 lg:col-span-1" : ""
            }`}
            style={{ animationDelay: `${(idx + 1) * 80}ms` }}
          >
            <ProjectCard {...project} index={idx + 1} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectList;
