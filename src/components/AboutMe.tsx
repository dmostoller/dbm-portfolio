"use client";
import { useState } from "react";
import Image from "next/image";
import { FC } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Email from "./Email";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";

const skills = [
  "TypeScript/JavaScript",
  "React.js/Next.js",
  "Tailwind CSS/GraphQL",
  "PostgreSQL/SQLite",
  "AWS/Cloud Architecture",
  "Python/Django/Flask",
  "CI/CD & DevOps",
  "Git/GitHub/Jest/Figma",
  "Node.js/Prisma/REST APIs",
];

const AboutMe: FC = () => {
  const [showBikePhoto, setShowBikePhoto] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);

  return (
    <section className="max-w-5xl mx-auto p-4 bg-terminal-color font-dos min-h-screen">
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        <motion.div variants={staggerItem}>
          <div className="relative h-[450px] w-full overflow-hidden rounded-3xl border border-[var(--terminal-color)]/20 shadow-glow-sm">
            <AnimatePresence mode="wait">
              <motion.div
                key={showBikePhoto ? "bike" : "headshot"}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0"
              >
                <Image
                  src={showBikePhoto ? "/images/bike.jpg" : "/images/headshot.png"}
                  alt={showBikePhoto ? "David on bike" : "David Mostoller"}
                  fill
                  className="object-cover"
                  priority
                />
              </motion.div>
            </AnimatePresence>
          </div>
          <motion.div
            className="px-4 pt-4 hidden md:block"
            variants={staggerItem}
          >
            <h2 className="font-semibold font-display mb-1 text-glow">Education</h2>
            <h3 className="text-[var(--terminal-color)]/80">Wesleyan University | Flatiron School</h3>
          </motion.div>
          <motion.div
            className="px-4 py-2 hidden md:block"
            variants={staggerItem}
          >
            <h2 className="font-semibold font-display mb-1 text-glow">Work</h2>
            <h3 className="text-[var(--terminal-color)]/80">
              Currently engineering solutions @{" "}
              <a
                href="https://corporate.comcast.com/"
                target="_blank"
                rel="noreferrer"
                className="hover-glow underline underline-offset-4 transition-all duration-200"
              >
                Comcast
              </a>
            </h3>
          </motion.div>
        </motion.div>
        <motion.div variants={staggerItem}>
          <motion.p
            className="leading-relaxed mb-6"
            variants={fadeInUp}
          >
            I&apos;m a{" "}
            <span className="text-[var(--theme-highlight)] text-glow">
              full-stack software engineer
            </span>{" "}
            who believes that the design of impactful web technologies emerges
            from iterative, team collaborations. I&apos;m currently building
            with TypeScript, React, Next.js, and Python.
          </motion.p>
          <motion.p
            className="leading-relaxed mb-6"
            variants={fadeInUp}
          >
            I have a background in audio engineering and music technology, and
            perform under the name{" "}
            <a
              href="https://superluminalpsy.com/"
              target="_blank"
              rel="noreferrer"
              className="text-[var(--theme-highlight)] hover-glow transition-all duration-200"
            >
              Kabayun
            </a>{" "}
            in my free time.
          </motion.p>
          <motion.p
            className="leading-relaxed mb-6"
            variants={fadeInUp}
          >
            When at home in Philly, I am often on my{" "}
            <motion.span
              className="text-[var(--theme-highlight)] cursor-pointer transition-all duration-200"
              onMouseEnter={() => setShowBikePhoto(true)}
              onMouseLeave={() => setShowBikePhoto(false)}
              whileHover={{ scale: 1.05 }}
            >
              bicycle
            </motion.span>{" "}
            or reading a sci-fi novel. Get in{" "}
            <motion.span
              className="underline underline-offset-4 font-dos hover-glow cursor-pointer transition-all duration-200"
              onClick={() => setShowEmailModal(true)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              touch
            </motion.span>
            .
          </motion.p>
          <Email
            isOpen={showEmailModal}
            onClose={() => setShowEmailModal(false)}
          />
          <motion.h2
            className="font-semibold font-display mt-6 text-glow"
            variants={fadeInUp}
          >
            Skills
          </motion.h2>

          <motion.div
            className="flex justify-start mt-3"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 px-2">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill}
                  className="flex items-center text-[var(--terminal-color)]/80 hover:text-[var(--terminal-color)] hover-glow transition-all duration-200"
                  variants={staggerItem}
                  custom={index}
                >
                  ► {skill}
                </motion.div>
              ))}
            </div>
          </motion.div>
          <div className="block md:hidden">
            <h2 className="font-semibold font-display mt-6 mb-2 text-glow">Education</h2>
            <h3 className="text-[var(--terminal-color)]/80">Wesleyan University | Flatiron School</h3>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default AboutMe;
