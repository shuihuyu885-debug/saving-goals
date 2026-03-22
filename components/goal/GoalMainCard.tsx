"use client";

import ProgressBar from "@/components/ui/ProgressBar";
import { DashboardGoal } from "@/lib/types";

interface GoalMainCardProps {
  goal: DashboardGoal;
}

export default function GoalMainCard({ goal }: GoalMainCardProps) {
  return (
    <div
      className="mx-4 rounded-3xl p-5 border border-[#6C2BFF]/30"
      style={{
        background: "linear-gradient(145deg, #1E1230 0%, #15121F 60%, #0F1018 100%)",
        boxShadow: "0 8px 32px rgba(108, 43, 255, 0.2)",
      }}
    >
      {/* Top row */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-[#21222C] border border-[#2A2B36] flex items-center justify-center text-xl">
            {goal.icon}
          </div>
          <div>
            <p className="text-[13px] font-semibold text-white">{goal.name}</p>
            <p className="text-[11px] text-[#A1A1AA]">Active Goal</p>
          </div>
        </div>
        <span
          className="px-2.5 py-1 rounded-full text-[11px] font-semibold"
          style={{
            background: "rgba(74, 222, 128, 0.15)",
            color: "#4ADE80",
            border: "1px solid rgba(74, 222, 128, 0.25)",
          }}
        >
          On Track
        </span>
      </div>

      {/* Saved amount */}
      <div className="mb-1">
        <span className="text-[36px] font-bold text-white tracking-tight">
          £{goal.saved.toLocaleString()}
        </span>
      </div>
      <p className="text-[13px] text-[#A1A1AA] mb-4">
        of £{goal.target.toLocaleString()} goal
      </p>

      {/* Progress bar */}
      <div className="mb-2">
        <ProgressBar percent={goal.percent} height={8} showGlow animated />
      </div>
      <div className="flex items-center justify-between">
        <span className="text-[12px] text-[#A78BFF] font-medium">{goal.percent}% complete</span>
        <span className="text-[12px] text-[#A1A1AA]">{goal.monthsRemaining} months remaining</span>
      </div>
    </div>
  );
}
