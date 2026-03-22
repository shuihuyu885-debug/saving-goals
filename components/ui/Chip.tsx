"use client";

interface ChipProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
  className?: string;
  size?: "sm" | "md";
}

export default function Chip({
  label,
  active = false,
  onClick,
  className = "",
  size = "md",
}: ChipProps) {
  return (
    <button
      onClick={onClick}
      className={`
        rounded-full font-medium transition-all duration-150 active:scale-95
        ${size === "sm" ? "px-3 py-1.5 text-[12px]" : "px-4 py-2 text-[13px]"}
        ${
          active
            ? "text-white"
            : "bg-[#21222C] text-[#A1A1AA] border border-[#2A2B36] hover:border-[#6C2BFF]/50"
        }
        ${className}
      `}
      style={
        active
          ? {
              background: "linear-gradient(to right, #6C2BFF, #4A6CFF)",
              boxShadow: "0 2px 10px rgba(108, 43, 255, 0.3)",
            }
          : {}
      }
    >
      {label}
    </button>
  );
}
