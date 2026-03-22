"use client";

import React from "react";

interface MobileShellProps {
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
  scrollable?: boolean;
}

export default function MobileShell({
  children,
  className = "",
  noPadding = false,
  scrollable = true,
}: MobileShellProps) {
  return (
    <div className="bg-[#0F0F14] flex items-start justify-center" style={{ minHeight: "100dvh" }}>
      <div
        className={`
          relative w-full max-w-sm bg-[#0F0F14]
          ${scrollable ? "overflow-y-auto" : "overflow-hidden"}
          overflow-x-hidden
          ${className}
        `}
        style={{ minHeight: "100dvh", ...(scrollable ? {} : { height: "100dvh" }) }}
      >
        {children}
      </div>
    </div>
  );
}
