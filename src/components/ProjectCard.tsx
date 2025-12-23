import { Project } from "@/data/projects";

interface ProjectCardProps extends Project {
  index?: number;
}

const ProjectCard = ({
  title,
  description,
  stack,
  links,
  index,
}: ProjectCardProps) => {
  return (
    <article className="dos-card group mb-6 bg-[var(--theme-bg)]">
      {/* Shadow layer for depth */}
      <div className="dos-card-shadow" />

      {/* Main card content */}
      <div className="relative p-4">
        {/* ASCII Header */}
        <header className="mb-3">
          <div className="text-[0.65rem] text-[var(--terminal-color)]/50 font-mono mb-1">
            +--[{index !== undefined ? `0${index + 1}`.slice(-2) : "XX"}]
            {"-".repeat(Math.max(0, 40 - title.length))}+
          </div>
          <h3 className="font-semibold text-lg flex items-center gap-2 phosphor-glow">
            <span className="text-[var(--theme-highlight)]">■</span>
            {title}
          </h3>
        </header>

        {/* Description */}
        <div className="mb-4">
          <p className="text-[var(--terminal-color)]/75 leading-relaxed text-sm">
            {description}
          </p>
        </div>

        {/* Tech Stack */}
        <div className="mb-4">
          <div className="text-[0.65rem] text-[var(--terminal-color)]/50 mb-2">
            {">"} tech.stack
          </div>
          <div className="flex flex-wrap gap-1.5">
            {stack.map((tech, idx) => (
              <span key={idx} className="tech-badge">
                [{tech}]
              </span>
            ))}
          </div>
        </div>

        {/* Action buttons */}
        <footer className="pt-3 border-t border-dashed border-[var(--terminal-color)]/30">
          <div className="flex gap-3">
            {links.github && (
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="dos-button text-sm group/btn"
              >
                <span className="text-[var(--terminal-color)] group-hover/btn:text-[var(--theme-bg)] transition-colors">
                  [
                </span>
                SOURCE
                <span className="text-[var(--terminal-color)] group-hover/btn:text-[var(--theme-bg)] transition-colors">
                  ]
                </span>
              </a>
            )}
            {links.demo && (
              <a
                href={links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="dos-button text-sm group/btn"
              >
                <span className="text-[var(--theme-highlight)] group-hover/btn:text-[var(--theme-bg)] transition-colors">
                  [
                </span>
                LAUNCH
                <span className="text-[var(--theme-highlight)] group-hover/btn:text-[var(--theme-bg)] transition-colors">
                  ]
                </span>
              </a>
            )}
          </div>
        </footer>
      </div>
    </article>
  );
};

export default ProjectCard;
