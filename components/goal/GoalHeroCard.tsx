"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Chip from "@/components/ui/Chip";
import PrimaryButton from "@/components/ui/PrimaryButton";
import GhostButton from "@/components/ui/GhostButton";
import { categories } from "@/data/mockData";
import { Category } from "@/lib/types";

export default function GoalHeroCard() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState<Category>("Travel");

  return (
    <div
      className="mx-4 rounded-3xl p-5 border border-[#2A2B36]"
      style={{
        background: "linear-gradient(145deg, #1E1230 0%, #15121F 50%, #0F1018 100%)",
        boxShadow: "0 8px 32px rgba(108, 43, 255, 0.15)",
      }}
    >
      {/* Label */}
      <div className="flex items-center gap-1.5 mb-3">
        <span className="text-[#A78BFF] text-[11px] font-semibold tracking-widest uppercase">
          ✦ New Goal
        </span>
      </div>

      {/* Title */}
      <h2 className="text-[22px] font-bold text-white mb-1.5 leading-tight">
        What are you saving for?
      </h2>
      <p className="text-[13px] text-[#A1A1AA] leading-relaxed mb-4">
        Define your goal and we'll find ways to make it easier to reach.
      </p>

      {/* Category chips */}
      <div className="flex flex-wrap gap-2 mb-5">
        {categories.map((cat) => (
          <Chip
            key={cat}
            label={cat}
            active={activeCategory === cat}
            onClick={() => setActiveCategory(cat)}
            size="sm"
          />
        ))}
      </div>

      {/* Primary CTA */}
      <PrimaryButton onClick={() => router.push("/ai-chat")}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0">
          <path
            d="M8 1C4.13 1 1 4.13 1 8C1 9.27 1.37 10.46 2 11.47L1 15L4.53 14C5.54 14.63 6.73 15 8 15C11.87 15 15 11.87 15 8C15 4.13 11.87 1 8 1Z"
            fill="white"
            fillOpacity="0.9"
          />
          <circle cx="5.5" cy="8.5" r="1" fill="#6C2BFF" />
          <circle cx="8" cy="8.5" r="1" fill="#6C2BFF" />
          <circle cx="10.5" cy="8.5" r="1" fill="#6C2BFF" />
        </svg>
        Start a Goal with Emma AI
      </PrimaryButton>

      {/* Ghost CTA */}
      <GhostButton onClick={() => router.push("/define-goal")} className="mt-2">
        or Set a Save Plan Manually
      </GhostButton>
    </div>
  );
}
