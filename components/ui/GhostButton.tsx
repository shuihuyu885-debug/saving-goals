"use client";

import React from "react";

interface GhostButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  fullWidth?: boolean;
  small?: boolean;
}

export default function GhostButton({
  children,
  onClick,
  disabled = false,
  className = "",
  fullWidth = true,
  small = false,
}: GhostButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        ${fullWidth ? "w-full" : ""}
        ${small ? "h-10 text-[13px]" : "h-[50px] text-[14px]"}
        rounded-2xl
        font-medium
        text-[#A1A1AA]
        flex items-center justify-center gap-2
        transition-all duration-150 active:opacity-70
        disabled:opacity-40 disabled:cursor-not-allowed
        bg-transparent
        ${className}
      `}
    >
      {children}
    </button>
  );
}
