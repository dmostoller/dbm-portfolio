"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import Image from "next/image";

const navLinks = [
  { href: "/about", label: "ABOUT" },
  { href: "/blog", label: "BLOG" },
  { href: "/projects", label: "PROJECTS" },
  { href: "/resume", label: "RESUME" },
];

const Header = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close menu on ESC key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    if (isMenuOpen) {
      document.addEventListener("keydown", handleEsc);
      return () => document.removeEventListener("keydown", handleEsc);
    }
  }, [isMenuOpen]);

  const isActive = (href: string) => pathname === href;

  return (
    <header className="fixed top-0 left-0 right-0 bg-[var(--theme-bg)] z-50 border-b-2 border-[var(--terminal-color)]">
      <div className="max-w-screen-xl mx-auto font-dos">
        {/* Desktop Header */}
        <div className="hidden lg:flex items-center justify-between px-4 py-2">
          {/* Window Controls (decorative) */}
          <div className="flex items-center gap-2 text-sm opacity-60">
            <span className="text-red-500">[-]</span>
            <span className="text-yellow-500">[□]</span>
            <span className="text-green-500">[X]</span>
          </div>

          {/* Logo - Centered */}
          <Link href="/" className="absolute left-1/2 -translate-x-1/2">
            <Image
              src="/images/dm3.png"
              alt="David Mostoller"
              className="object-cover block dark:hidden"
              height={28}
              width={200}
            />
            <Image
              src="/images/dm2.png"
              alt="David Mostoller"
              className="object-cover hidden dark:block"
              height={28}
              width={200}
            />
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 text-sm transition-all group ${
                  isActive(link.href)
                    ? "bg-[var(--button-bg)] font-bold"
                    : "hover:bg-[var(--button-bg)]"
                }`}
              >
                <span
                  className={`transition-colors ${
                    isActive(link.href)
                      ? "text-[var(--theme-highlight)]"
                      : "group-hover:text-[var(--theme-highlight)]"
                  }`}
                >
                  [
                </span>
                {link.label}
                <span
                  className={`transition-colors ${
                    isActive(link.href)
                      ? "text-[var(--theme-highlight)]"
                      : "group-hover:text-[var(--theme-highlight)]"
                  }`}
                >
                  ]
                </span>
                {/* Active indicator dot */}
                {isActive(link.href) && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-[var(--theme-highlight)]" />
                )}
              </Link>
            ))}
          </nav>
        </div>

        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between px-4 py-3">
          <Link href="/">
            <Image
              src="/images/dm3.png"
              alt="David Mostoller"
              className="object-cover block dark:hidden"
              height={24}
              width={180}
            />
            <Image
              src="/images/dm2.png"
              alt="David Mostoller"
              className="object-cover hidden dark:block"
              height={24}
              width={180}
            />
          </Link>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="px-3 py-2 border border-[var(--terminal-color)] hover:bg-[var(--button-bg)] transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? "[X]" : "[=]"}
          </button>
        </div>

        {/* Mobile Menu Panel */}
        <div
          className={`
            lg:hidden fixed inset-0 bg-[var(--theme-bg)] z-50
            transform transition-transform duration-300 ease-in-out
            ${isMenuOpen ? "translate-x-0" : "translate-x-full"}
            flex flex-col
          `}
        >
          {/* Menu Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b-2 border-[var(--terminal-color)]">
            <span className="font-bold">NAVIGATION</span>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="px-3 py-2 border border-[var(--terminal-color)] hover:bg-[var(--button-bg)] transition-colors"
            >
              [X]
            </button>
          </div>

          {/* ASCII Frame */}
          <div className="px-4 py-4 text-center text-sm opacity-60">
            <pre className="inline-block text-left">
              {`╔════════════════════════╗
║       MAIN MENU        ║
╚════════════════════════╝`}
            </pre>
          </div>

          {/* Menu Links */}
          <nav className="flex-1 px-4">
            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
              className={`flex items-center gap-2 p-4 text-lg border-b border-dashed border-[var(--terminal-color)]/30 transition-all ${
                pathname === "/"
                  ? "bg-[var(--button-bg)] pl-6"
                  : "hover:bg-[var(--button-bg)] hover:pl-6"
              }`}
            >
              <span className="text-[var(--theme-highlight)]">►</span>
              HOME
              {pathname === "/" && (
                <span className="ml-auto text-[var(--theme-highlight)]">*</span>
              )}
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center gap-2 p-4 text-lg border-b border-dashed border-[var(--terminal-color)]/30 transition-all ${
                  isActive(link.href)
                    ? "bg-[var(--button-bg)] pl-6"
                    : "hover:bg-[var(--button-bg)] hover:pl-6"
                }`}
              >
                <span className="text-[var(--theme-highlight)]">►</span>
                {link.label}
                {isActive(link.href) && (
                  <span className="ml-auto text-[var(--theme-highlight)]">
                    *
                  </span>
                )}
              </Link>
            ))}
          </nav>

          {/* Menu Footer */}
          <div className="px-4 py-4 border-t border-[var(--terminal-color)] text-center text-xs opacity-60">
            <pre className="inline-block">
              {`[ESC] Close  |  v1.0.0`}
            </pre>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
