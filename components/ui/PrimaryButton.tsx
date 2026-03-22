"use client";

import React from "react";

interface PrimaryButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  fullWidth?: boolean;
  type?: "button" | "submit";
}

export default function PrimaryButton({
  children,
  onClick,
  disabled = false,
  className = "",
  fullWidth = true,
  type = "button",
}: PrimaryButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${fullWidth ? "w-full" : ""}
        h-[54px] rounded-2xl
        font-semibold text-[15px] text-white
        flex items-center justify-center gap-2
        transition-all duration-150 active:scale-[0.98]
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
      style={{
        background: disabled
          ? "#2A2B36"
          : "linear-gradient(to right, #6C2BFF, #4A6CFF)",
        boxShadow: disabled ? "none" : "0 4px 20px rgba(108, 43, 255, 0.35)",
      }}
    >
      {children}
    </button>
  );
}
