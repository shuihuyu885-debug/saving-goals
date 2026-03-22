"use client";

import { useState, useEffect } from "react";

/**
 * Full-screen overlay with a simple fade-in.
 * Used for transient screens (e.g. goal-created) that auto-advance quickly.
 */
export default function FullScreenTransition({ children }: { children: React.ReactNode }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() =>
      requestAnimationFrame(() => setVisible(true))
    );
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col"
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 0.3s ease",
      }}
    >
      {children}
    </div>
  );
}
