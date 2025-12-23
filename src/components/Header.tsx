"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/about", label: "ABOUT" },
  { href: "/blog", label: "BLOG" },
  { href: "/projects", label: "PROJECTS" },
  { href: "/resume", label: "RESUME" },
];

const Header = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-4 border-none md:border-b border-[var(--terminal-color)]/30 bg-[var(--theme-bg)]/80 backdrop-blur-md supports-[backdrop-filter]:bg-[var(--theme-bg)]/60">
      <div className="max-w-screen-2xl mx-auto text-center font-dos">
        <div className="flex justify-between items-center gap-2 lg:hidden">
          <Link href="/" className="hover-glow transition-all duration-200">
            <Image
              src="/images/dm3.png"
              alt="David Mostoller"
              className="object-cover ml-4 block dark:hidden"
              height={32}
              width={240}
            />
            <Image
              src="/images/dm2.png"
              alt="David Mostoller"
              className="object-cover ml-4 hidden dark:block"
              height={32}
              width={240}
            />
          </Link>
          <motion.button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden fixed top-4 right-4 bg-[var(--theme-bg)]/90 backdrop-blur-sm border border-[var(--terminal-color)]/50 font-mono whitespace-pre transition-all duration-200 hover:border-[var(--terminal-color)] hover:shadow-glow-sm"
            aria-label="Toggle menu"
            whileTap={{ scale: 0.95 }}
          >
            <Menu className="h-8 w-8" />
          </motion.button>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="lg:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                onClick={() => setIsMenuOpen(false)}
              />
              {/* Menu panel */}
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 30, stiffness: 300 }}
                className="lg:hidden fixed top-0 right-0 h-full w-full max-w-sm glass z-50 pt-16"
              >
                <div className="px-4 py-2 border-b text-xl border-[var(--terminal-color)]/30 mb-4 text-glow">
                  ╔═ MENU ═╗
                </div>
                <nav className="flex flex-col gap-1 px-4">
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <Link
                      href="/"
                      onClick={() => setIsMenuOpen(false)}
                      className={`block p-3 text-lg transition-all duration-200 ${
                        pathname === "/"
                          ? "bg-[var(--button-bg)] text-glow"
                          : "hover:bg-[var(--button-bg)]/50 hover:text-glow"
                      }`}
                    >
                      [HOME]
                    </Link>
                  </motion.div>
                  {navLinks.map((link, i) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + (i + 1) * 0.05 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsMenuOpen(false)}
                        className={`block p-3 text-lg transition-all duration-200 ${
                          pathname === link.href
                            ? "bg-[var(--button-bg)] text-glow"
                            : "hover:bg-[var(--button-bg)]/50 hover:text-glow"
                        }`}
                      >
                        [{link.label}]
                      </Link>
                    </motion.div>
                  ))}
                </nav>
                <motion.button
                  onClick={() => setIsMenuOpen(false)}
                  className="absolute top-4 right-4 px-3 text-2xl py-2 hover:bg-[var(--button-bg)]/50 hover:text-glow transition-all duration-200"
                  whileTap={{ scale: 0.95 }}
                >
                  [X]
                </motion.button>
              </motion.div>
            </>
          )}
        </AnimatePresence>
        <nav className="hidden lg:flex flex-wrap justify-between items-center gap-4 px-2 max-w-screen-lg mx-auto">
          <Link href="/" className="hover-glow transition-all duration-200">
            <Image
              src="/images/dm3.png"
              alt="David Mostoller"
              className="object-cover block dark:hidden"
              height={32}
              width={240}
            />
            <Image
              src="/images/dm2.png"
              alt="David Mostoller"
              className="object-cover hidden dark:block"
              height={32}
              width={240}
            />
          </Link>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative px-6 py-2 text-sm sm:text-base transition-all duration-200 ${
                pathname === link.href
                  ? "bg-[var(--button-bg)] font-bold text-glow"
                  : "hover:bg-[var(--button-bg)]/50 hover-glow"
              }`}
            >
              <span className="relative z-10">[{link.label}]</span>
              {pathname === link.href && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute inset-0 bg-[var(--button-bg)] -z-0"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
