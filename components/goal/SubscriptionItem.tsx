"use client";

import { Subscription } from "@/lib/types";

interface SubscriptionItemProps {
  subscription: Subscription;
}

const logoColors: Record<string, { bg: string; text: string }> = {
  N: { bg: "#E50914", text: "#FFFFFF" },
  S: { bg: "#1DB954", text: "#FFFFFF" },
  "D+": { bg: "#0063E5", text: "#FFFFFF" },
};

export default function SubscriptionItem({ subscription }: SubscriptionItemProps) {
  const colors = logoColors[subscription.logo] ?? { bg: "#2A2B36", text: "#FFFFFF" };

  return (
    <div className="flex items-center gap-3 py-3">
      {/* Logo */}
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center text-[12px] font-bold flex-shrink-0"
        style={{ background: colors.bg, color: colors.text }}
      >
        {subscription.logo}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-0.5">
          <span className="text-[14px] font-semibold text-white">{subscription.name}</span>
          <span className="text-[13px] font-semibold text-white flex-shrink-0">
            £{subscription.cost.toFixed(2)}/mo
          </span>
        </div>
        <p className="text-[12px] text-[#A1A1AA] truncate">{subscription.suggestion}</p>
      </div>

      {/* Review badge */}
      <div className="flex-shrink-0">
        <span
          className="px-2 py-1 rounded-lg text-[10px] font-semibold whitespace-nowrap"
          style={{
            background: "rgba(108, 43, 255, 0.15)",
            color: "#A78BFF",
            border: "1px solid rgba(108, 43, 255, 0.25)",
          }}
        >
          Review
        </span>
      </div>
    </div>
  );
}
