"use client";

import React from "react";

interface SecondaryButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  fullWidth?: boolean;
  variant?: "default" | "blue";
}

export default function SecondaryButton({
  children,
  onClick,
  disabled = false,
  className = "",
  fullWidth = true,
  variant = "default",
}: SecondaryButtonProps) {
  const borderColor = variant === "blue" ? "#4A6CFF" : "#2A2B36";
  const textColor = variant === "blue" ? "#4A6CFF" : "#A1A1AA";

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        ${fullWidth ? "w-full" : ""}
        h-[54px] rounded-2xl
        font-semibold text-[15px]
        flex items-center justify-center gap-2
        transition-all duration-150 active:scale-[0.98]
        disabled:opacity-50 disabled:cursor-not-allowed
        bg-transparent
        ${className}
      `}
      style={{
        border: `1.5px solid ${disabled ? "#2A2B36" : borderColor}`,
        color: disabled ? "#52525B" : textColor,
      }}
    >
      {children}
    </button>
  );
}
