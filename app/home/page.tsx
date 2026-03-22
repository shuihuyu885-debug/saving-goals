"use client";

import { useRouter } from "next/navigation";
import MobileShell from "@/components/layout/MobileShell";
import StatusBar from "@/components/layout/StatusBar";
import BottomNav from "@/components/layout/BottomNav";
import GoalHeroCard from "@/components/goal/GoalHeroCard";
import GoalRow from "@/components/goal/GoalRow";
import { existingGoals } from "@/data/mockData";

export default function HomePage() {
  const router = useRouter();

  return (
    <MobileShell scrollable={false}>
      <div className="flex flex-col" style={{ height: "100dvh" }}>

        {/* Fixed header */}
        <div className="flex-shrink-0 bg-[#0F0F14]">
          <StatusBar />
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto">
          {/* Greeting */}
          <div className="px-5 pt-3 pb-4">
            <p className="text-[14px] text-[#A1A1AA] mb-0.5">Good morning 👋</p>
            <h1 className="text-[24px] font-bold text-white">User Name</h1>
          </div>

          {/* Hero Card */}
          <GoalHeroCard />

          {/* Your Goals */}
          <div className="px-5 mt-7 mb-3">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[17px] font-bold text-white">Your Goals</h2>
              <button
                onClick={() => router.push("/dashboard")}
                className="text-[13px] font-medium text-[#A78BFF] active:opacity-70"
              >
                See all
              </button>
            </div>

            <div className="space-y-3 pb-4">
              {existingGoals.map((goal) => (
                <GoalRow
                  key={goal.name}
                  goal={goal}
                  onClick={goal.name === "Japan Trip" ? () => router.push("/dashboard") : undefined}
                />
              ))}
            </div>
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
