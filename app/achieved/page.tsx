"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getNavDirection } from "@/lib/navDirection";
import SheetLayout from "@/components/layout/SheetLayout";
import SlidePageLayout from "@/components/layout/SlidePageLayout";
import PrimaryButton from "@/components/ui/PrimaryButton";
import SecondaryButton from "@/components/ui/SecondaryButton";
import { newGoal } from "@/data/mockData";

export default function AchievedPage() {
  const router = useRouter();
  const [Layout] = useState(() =>
    getNavDirection() === "back" ? SlidePageLayout : SheetLayout
  );

  return (
    <Layout>
      <div className="flex flex-col flex-1 min-h-0">
        {/* Green gradient top */}
        <div
          className="absolute top-0 left-0 right-0 h-56 pointer-events-none z-0"
          style={{
            background: "linear-gradient(180deg, rgba(74, 222, 128, 0.2) 0%, transparent 100%)",
          }}
        />

        <div className="flex-1 overflow-y-auto relative z-10">
          <div className="px-5 pt-4 pb-8 flex flex-col items-center">
            {/* Celebration icon */}
            <div className="mt-6 mb-6">
              <div
                className="w-28 h-28 rounded-full flex items-center justify-center text-5xl mx-auto"
                style={{
                  background: "linear-gradient(135deg, rgba(74,222,128,0.25), rgba(34,197,94,0.15))",
                  border: "2px solid rgba(74,222,128,0.4)",
                  boxShadow: "0 8px 32px rgba(74, 222, 128, 0.25)",
                }}
              >
                🌟
              </div>
            </div>

            <h1 className="text-[28px] font-bold text-white text-center mb-2">
              Goal achieved!
            </h1>
            <p className="text-[14px] text-[#A1A1AA] text-center leading-relaxed mb-7 max-w-[260px]">
              You saved £{newGoal.target.toLocaleString()} for your {newGoal.name.replace(" 2025", "")}. Time to book those flights!
            </p>

            {/* Achievement card */}
            <div className="w-full rounded-2xl bg-[#1A1B22] border border-[#2A2B36] p-4 mb-4">
              <p className="text-[11px] font-semibold text-[#A1A1AA] uppercase tracking-widest mb-3">
                Achievement Details
              </p>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] text-[#A1A1AA]">Total Saved</span>
                  <span className="text-[13px] font-bold text-[#4ADE80]">
                    £{newGoal.target.toLocaleString()}
                  </span>
                </div>
                <div className="h-px bg-[#2A2B36]" />
                <div className="flex items-center justify-between">
                  <span className="text-[13px] text-[#A1A1AA]">Time taken</span>
                  <span className="text-[13px] font-semibold text-white">12 months</span>
                </div>
                <div className="h-px bg-[#2A2B36]" />
                <div className="flex items-center justify-between">
                  <span className="text-[13px] text-[#A1A1AA]">Streak</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[13px] font-semibold text-[#F59E0B]">12/12 months</span>
                    <span className="text-[14px]">🔥</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Streak badge */}
            <div
              className="flex items-center gap-2 px-4 py-3 rounded-2xl w-full mb-7"
              style={{
                background: "linear-gradient(to right, rgba(245, 158, 11, 0.15), rgba(239, 140, 34, 0.1))",
                border: "1px solid rgba(245, 158, 11, 0.25)",
              }}
            >
              <span className="text-[22px]">🏅</span>
              <div>
                <p className="text-[13px] font-semibold text-[#F59E0B]">
                  12-month saving streak achieved!
                </p>
                <p className="text-[11px] text-[#A1A1AA]">
                  Consistent savings every month
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="w-full space-y-3">
              <PrimaryButton onClick={() => router.push("/home")}>
                Set a New Goal
              </PrimaryButton>
              <SecondaryButton onClick={() => router.push("/dashboard")}>
                View Goal Summary
              </SecondaryButton>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
