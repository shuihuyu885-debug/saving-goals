"use client";

import ProgressBar from "@/components/ui/ProgressBar";
import { ExistingGoal } from "@/lib/types";

interface GoalRowProps {
  goal: ExistingGoal;
  onClick?: () => void;
}

export default function GoalRow({ goal, onClick }: GoalRowProps) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 p-4 rounded-2xl bg-[#1A1B22] border border-[#2A2B36] active:opacity-80 transition-opacity text-left"
    >
      {/* Icon */}
      <div className="w-11 h-11 rounded-xl bg-[#21222C] flex items-center justify-center text-xl flex-shrink-0">
        {goal.icon}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[14px] font-semibold text-white truncate">{goal.name}</span>
          <span className="text-[13px] font-semibold text-[#A78BFF] ml-2 flex-shrink-0">
            {goal.percent}%
          </span>
        </div>
        <ProgressBar percent={goal.percent} height={5} showGlow />
        <div className="flex items-center justify-between mt-1.5">
          <span className="text-[12px] text-[#A1A1AA]">
            £{goal.current.toLocaleString()} of £{goal.target.toLocaleString()}
          </span>
        </div>
      </div>
    </button>
  );
}
