"use client";
import { useEffect, useMemo } from "react";
import { useParticles } from "@/context/ParticleContext";

const PARTICLE_COUNT = 40;

interface Particle {
  x: number;
  y: number;
  speed: number;
  size: number;
  opacity: number;
}

export default function ParticleRenderer() {
  const { particles, setParticles, showParticles } = useParticles();

  useEffect(() => {
    if (showParticles) {
      setParticles(
        Array.from({ length: PARTICLE_COUNT }, () => ({
          x: Math.random() * 100,
          y: Math.random() * 100,
          speed: 0.8 + Math.random() * 2.5,
          size: 0.5 + Math.random() * 1.5,
          opacity: 0.3 + Math.random() * 0.7,
        })),
      );
    } else {
      setParticles([]);
    }
  }, [setParticles, showParticles]);

  const particleElements = useMemo(
    () =>
      particles.map((p: Particle, i: number) => (
        <div
          key={i}
          className="absolute rounded-full animate-particle"
          style={{
            left: `${p.x}%`,
            bottom: `${p.y}%`,
            animationDuration: `${p.speed}s`,
            width: `${p.size * 4}px`,
            height: `${p.size * 4}px`,
            backgroundColor: "var(--terminal-color)",
            opacity: p.opacity * 0.6,
            boxShadow: `0 0 ${p.size * 6}px var(--glow-color-subtle)`,
          }}
        />
      )),
    [particles]
  );

  if (!showParticles) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {particleElements}
    </div>
  );
}
