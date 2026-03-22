"use client";

import { useRouter } from "next/navigation";
import MobileShell from "@/components/layout/MobileShell";
import StatusBar from "@/components/layout/StatusBar";
import TopBar from "@/components/layout/TopBar";
import BottomNav from "@/components/layout/BottomNav";
import GoalMainCard from "@/components/goal/GoalMainCard";
import ProgressBreakdown from "@/components/goal/ProgressBreakdown";
import InsightCard from "@/components/goal/InsightCard";
import SavingPill from "@/components/goal/SavingPill";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { dashboardGoal } from "@/data/mockData";

export default function DashboardPage() {
  const router = useRouter();

  return (
    <MobileShell scrollable={false}>
      <div className="flex flex-col" style={{ height: "100dvh" }}>

        {/* Fixed header */}
        <div className="flex-shrink-0 bg-[#0F0F14]">
          <StatusBar />
          <TopBar title="Goal: Japan Trip" backHref="/home" showClose={false} />
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto pb-4">
          <GoalMainCard goal={dashboardGoal} />

          {/* Stats row */}
          <div className="flex gap-3 px-4 mt-4">
            {[
              { label: "Monthly", value: `£${dashboardGoal.userContribution}` },
              { label: "Duration", value: `${12} mo` },
              { label: "Complete", value: `${dashboardGoal.percent}%` },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex-1 rounded-2xl bg-[#1A1B22] border border-[#2A2B36] p-3 text-center"
              >
                <p className="text-[18px] font-bold text-white">{stat.value}</p>
                <p className="text-[11px] text-[#A1A1AA] mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Add Money button */}
          <div className="px-4 mt-4">
            <PrimaryButton onClick={() => router.push("/add-money")}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="7.5" stroke="white" strokeWidth="1.5" />
                <path d="M9 5.5V12.5M5.5 9H12.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              Add Money
            </PrimaryButton>
          </div>

          {/* Progress breakdown */}
          <div className="px-4 mt-4">
            <ProgressBreakdown
              userContribution={dashboardGoal.userContribution}
              optimisationPotential={dashboardGoal.optimisationPotential}
              interestEarned={dashboardGoal.interestEarned}
              monthlyTotal={dashboardGoal.monthlyTotal}
            />
          </div>

          {/* Insight card */}
          <div className="px-4 mt-4">
            <InsightCard
              rows={[
                {
                  label: "On track — you're £0 behind schedule. Keep it up!",
                  value: "✓",
                  highlight: true,
                },
                {
                  label: "Adding £50 extra this month puts you 3 weeks ahead.",
                  value: "+3 wks",
                  highlight: true,
                },
              ]}
            />
          </div>

          {/* Saving pill */}
          <div className="px-4 mt-4">
            <SavingPill
              text="Optimise Subscription Cost"
              savings="Save up to £40/mo"
              onClick={() => router.push("/make-easier")}
            />
          </div>

          {/* Achieved button */}
          <div className="px-4 mt-3">
            <button
              onClick={() => router.push("/achieved")}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl text-[13px] font-medium text-[#A1A1AA] border border-[#2A2B36] bg-transparent active:opacity-70 transition-opacity"
            >
              <span>🏆</span>
              View Achievement (Goal Achieved)
            </button>
          </div>
        </div>

        {/* Always-visible tab bar */}
        <div className="flex-shrink-0">
          <BottomNav active="save" />
        </div>

      </div>
    </MobileShell>
  );
}
