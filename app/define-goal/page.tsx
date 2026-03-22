"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { setNavDirection, getNavDirection } from "@/lib/navDirection";
import SheetLayout from "@/components/layout/SheetLayout";
import SlidePageLayout from "@/components/layout/SlidePageLayout";
import StepHeader from "@/components/goal/StepHeader";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { goalIcons } from "@/data/mockData";

export default function DefineGoalPage() {
  const router = useRouter();
  // Slide up when entering fresh from home; slide from left when navigating back
  const [Layout] = useState(() =>
    getNavDirection() === "back" ? SlidePageLayout : SheetLayout
  );
  const [selectedIcon, setSelectedIcon] = useState("✈️");
  const [goalName, setGoalName] = useState("Japan Trip 2025");

  return (
    <Layout>
      <div className="flex flex-col flex-1 min-h-0">
        <div className="flex-shrink-0">
          <StepHeader step={1} totalSteps={3} showBack={false} showClose={true} />
        </div>

        <div className="flex-1 overflow-y-auto px-5 pt-2 pb-8">
          <div className="flex flex-col" style={{ minHeight: "100%" }}>
            {/* Title */}
            <div className="mb-7">
              <h1 className="text-[26px] font-bold text-white leading-tight mb-2">
                Define your goal{" "}
                <span className="text-[#A78BFF]">✦</span>
              </h1>
              <p className="text-[14px] text-[#A1A1AA]">
                Give your goal a name and pick an icon.
              </p>
            </div>

            {/* Icon picker */}
            <div className="mb-6">
              <p className="text-[11px] font-semibold text-[#A1A1AA] uppercase tracking-widest mb-3">
                Choose Icon
              </p>
              <div className="flex gap-3">
                {goalIcons.map((icon) => (
                  <button
                    key={icon}
                    onClick={() => setSelectedIcon(icon)}
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transition-all duration-150 active:scale-95"
                    style={{
                      background:
                        selectedIcon === icon
                          ? "linear-gradient(135deg, rgba(108,43,255,0.3), rgba(74,108,255,0.3))"
                          : "#1A1B22",
                      border:
                        selectedIcon === icon
                          ? "2px solid #6C2BFF"
                          : "1.5px solid #2A2B36",
                      boxShadow:
                        selectedIcon === icon
                          ? "0 0 16px rgba(108, 43, 255, 0.3)"
                          : "none",
                    }}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>

            {/* Name input */}
            <div className="mb-6">
              <label className="block text-[11px] font-semibold text-[#A1A1AA] uppercase tracking-widest mb-2">
                Goal Name
              </label>
              <div
                className="rounded-2xl border px-4 py-4 transition-all"
                style={{
                  background: "#1A1B22",
                  borderColor: goalName ? "#6C2BFF" : "#2A2B36",
                  boxShadow: goalName ? "0 0 0 2px rgba(108,43,255,0.15)" : "none",
                }}
              >
                <input
                  type="text"
                  value={goalName}
                  onChange={(e) => setGoalName(e.target.value)}
                  placeholder="e.g. Japan Trip 2025"
                  className="w-full text-[16px] font-medium text-white placeholder-[#52525B] bg-transparent outline-none"
                />
              </div>
            </div>

            {/* Spacer */}
            <div className="flex-1" />

            {/* CTA */}
            <PrimaryButton
              onClick={() => { setNavDirection("forward"); router.push("/target-amount"); }}
              disabled={!goalName.trim()}
            >
              Next
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M7 5L11 9L7 13" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </PrimaryButton>
          </div>
        </div>
      </div>
    </Layout>
  );
}
