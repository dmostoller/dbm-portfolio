"use client";
import { createContext, useContext, useState } from "react";

export interface Particle {
  x: number;
  y: number;
  speed: number;
  size: number;
  opacity: number;
}

type ParticleContextType = {
  particles: Particle[];
  setParticles: (particles: Particle[]) => void;
  showParticles: boolean;
  setShowParticles: (show: boolean) => void;
};

const ParticleContext = createContext<ParticleContextType | undefined>(
  undefined,
);

export function ParticleProvider({ children }: { children: React.ReactNode }) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [showParticles, setShowParticles] = useState(true); // Add this

  return (
    <ParticleContext.Provider
      value={{ particles, setParticles, showParticles, setShowParticles }}
    >
      {children}
    </ParticleContext.Provider>
  );
}

export function useParticles() {
  const context = useContext(ParticleContext);
  if (!context)
    throw new Error("useParticles must be used within ParticleProvider");
  return context;
}
