"use client";

import { useState, useEffect } from "react";
import { getNavDirection } from "@/lib/navDirection";

interface SlidePageLayoutProps {
  children: React.ReactNode;
}

/**
 * Card-style overlay that slides in from the right (forward) or left (back).
 * Used for overlay→overlay transitions within a flow.
 */
export default function SlidePageLayout({ children }: SlidePageLayoutProps) {
  // Capture direction at mount time — before the animation starts
  const [slideDir] = useState(() => getNavDirection());
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() =>
      requestAnimationFrame(() => setVisible(true))
    );
    return () => cancelAnimationFrame(id);
  }, []);

  const hiddenTranslate = slideDir === "back" ? "translateX(-100%)" : "translateX(100%)";

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50">
      <div
        className="w-full max-w-[402px] bg-[#0F0F14] flex flex-col overflow-hidden"
        style={{
          height: "96dvh",
          borderRadius: "24px 24px 0 0",
          transform: visible ? "translateX(0)" : hiddenTranslate,
          transition: "transform 0.32s cubic-bezier(0.32, 0.72, 0, 1)",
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
