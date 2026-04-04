"use client";

import { useState, useEffect } from "react";

interface SheetLayoutProps {
  children: React.ReactNode;
}

/**
 * Full-screen bottom-sheet overlay.
 * Slides up from the bottom on mount — used for all non-base pages
 * (pages without a tab bar).
 */
export default function SheetLayout({ children }: SheetLayoutProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Double rAF ensures the initial translateY(100%) is painted before
    // we set visible=true and trigger the transition.
    const id = requestAnimationFrame(() =>
      requestAnimationFrame(() => setVisible(true))
    );
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 0.25s ease" }}
    >
      <div
        className="w-full max-w-[402px] bg-[#0F0F14] flex flex-col overflow-hidden"
        style={{
          height: "96dvh",
          borderRadius: "24px 24px 0 0",
          transform: visible ? "translateY(0)" : "translateY(100%)",
          transition: "transform 0.38s cubic-bezier(0.32, 0.72, 0, 1)",
          boxShadow: "0 -1px 0 rgba(255,255,255,0.12), 0 -8px 32px rgba(0,0,0,0.8)",
        }}
      >
        {/* Drag handle */}
        <div className="flex justify-center pt-3 pb-1 flex-shrink-0">
          <div className="w-10 h-[4px] rounded-full bg-[#3A3B46]" />
        </div>

        {children}
      </div>
    </div>
  );
}
