"use client";

import { ReactNode } from "react";

interface DosWindowProps {
  title: string;
  children: ReactNode;
  className?: string;
  showStatusBar?: boolean;
  statusText?: string;
  variant?: "default" | "compact" | "dialog";
}

export default function DosWindow({
  title,
  children,
  className = "",
  showStatusBar = false,
  statusText = "Ready",
  variant = "default",
}: DosWindowProps) {
  const contentPadding = {
    default: "p-4",
    compact: "p-3",
    dialog: "p-3",
  };

  return (
    <div className={`dos-window ${className}`}>
      {/* Title Bar */}
      <div className="dos-window-titlebar">
        <div className="dos-window-buttons">
          <span className="dos-window-btn">[-]</span>
          <span className="dos-window-btn">[□]</span>
          <span className="dos-window-btn">[X]</span>
        </div>
        <div className="dos-window-title">{title}</div>
        <div className="w-16" aria-hidden="true" />
      </div>

      {/* Content Area */}
      <div className={`dos-window-content ${contentPadding[variant]}`}>
        {children}
      </div>

      {/* Status Bar */}
      {showStatusBar && (
        <div className="dos-window-statusbar">
          <span>{statusText}</span>
          <span className="opacity-60">
            {new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>
      )}
    </div>
  );
}
