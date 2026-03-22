"use client";

interface ProgressBarProps {
  percent: number;
  height?: number;
  color?: "purple" | "success" | "amber";
  animated?: boolean;
  className?: string;
  showGlow?: boolean;
}

export default function ProgressBar({
  percent,
  height = 6,
  color = "purple",
  animated = false,
  className = "",
  showGlow = false,
}: ProgressBarProps) {
  const clampedPercent = Math.min(100, Math.max(0, percent));

  const gradients = {
    purple: "linear-gradient(to right, #6C2BFF, #4A6CFF)",
    success: "linear-gradient(to right, #4ADE80, #22c55e)",
    amber: "linear-gradient(to right, #F59E0B, #EF8C22)",
  };

  const glowColors = {
    purple: "rgba(108, 43, 255, 0.4)",
    success: "rgba(74, 222, 128, 0.4)",
    amber: "rgba(245, 158, 11, 0.4)",
  };

  return (
    <div
      className={`w-full rounded-full overflow-hidden bg-[#2A2B36] ${className}`}
      style={{ height: `${height}px` }}
    >
      <div
        className={`h-full rounded-full ${animated ? "transition-all duration-1000 ease-out" : ""}`}
        style={{
          width: `${clampedPercent}%`,
          background: gradients[color],
          boxShadow: showGlow
            ? `0 0 8px ${glowColors[color]}`
            : undefined,
        }}
      />
    </div>
  );
}
