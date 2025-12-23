"use client";

import { Drawer } from "vaul";
import { useState } from "react";
import Email from "./Email";

const socialLinks = [
  { href: "https://github.com/dmostoller", label: "GITHUB" },
  { href: "https://linkedin.com/in/david-mostoller", label: "LINKEDIN" },
  { href: "https://medium.com/@dmostoller", label: "MEDIUM" },
  { href: "https://bsky.app/profile/davemostoller.bsky.social", label: "BLUESKY" },
  { href: "https://calendly.com/dmostoller/15-minute-coffee-virtual-chat", label: "CALENDLY" },
];

const SocialLinks = () => {
  const [showEmailModal, setShowEmailModal] = useState(false);

  const SocialLinksContent = () => (
    <div className="max-w-xs sm:max-w-xl md:max-w-2xl lg:max-w-5xl mx-auto p-2 sm:p-3 md:p-4">
      <div className="grid grid-cols-1 lg:grid-cols-6 font-dos gap-1">
        {socialLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:bg-[var(--button-bg)]/50 hover-glow text-md sm:text-base py-2 sm:py-2 text-center transition-all duration-200"
          >
            [{link.label}]
          </a>
        ))}
        <button
          onClick={() => setShowEmailModal(true)}
          className="hover:bg-[var(--button-bg)]/50 hover-glow text-md sm:text-base py-2 sm:py-2 text-center transition-all duration-200"
        >
          [CONTACT]
        </button>
      </div>
    </div>
  );

  return (
    <>
      <Drawer.Root>
        <Drawer.Trigger className="fixed bottom-10 left-0 right-0 h-4 flex justify-center lg:hidden">
          <div className="px-4 py-2 w-44 text-sm font-semibold bg-[var(--button-bg)] font-dos shadow-glow-sm hover:shadow-glow transition-all duration-200">
            Connect With Me
          </div>
        </Drawer.Trigger>
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 bg-black/40 backdrop-blur-sm" />
          <Drawer.Content className="glass fixed bottom-0 left-0 right-0 mt-24 h-fit rounded-t-[10px] border-t border-[var(--terminal-color)]/30">
            <Drawer.Title className="sr-only">Connect With Me</Drawer.Title>
            <Drawer.Description className="sr-only">
              Social media links and contact information
            </Drawer.Description>
            <div className="w-12 h-1.5 mt-2 mx-auto bg-[var(--terminal-color)]/50 rounded-full" />
            <SocialLinksContent />
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
      <footer className="fixed bottom-0 left-0 right-0 bg-[var(--theme-bg)]/80 backdrop-blur-md supports-[backdrop-filter]:bg-[var(--theme-bg)]/60 z-10 hidden lg:block border-t border-[var(--terminal-color)]/20">
        <SocialLinksContent />
      </footer>
      <Email isOpen={showEmailModal} onClose={() => setShowEmailModal(false)} />
    </>
  );
};

export default SocialLinks;
