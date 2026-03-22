"use client";

import { useRouter } from "next/navigation";
import { setNavDirection } from "@/lib/navDirection";
import SlidePageLayout from "@/components/layout/SlidePageLayout";
import StepHeader from "@/components/goal/StepHeader";
import PrimaryButton from "@/components/ui/PrimaryButton";
import SecondaryButton from "@/components/ui/SecondaryButton";
import ProgressBreakdown from "@/components/goal/ProgressBreakdown";
import { newGoal } from "@/data/mockData";

export default function PlanReviewPage() {
  const router = useRouter();

  return (
    <SlidePageLayout>
      <div className="flex flex-col flex-1 min-h-0">
        <div className="flex-shrink-0">
          <StepHeader step={3} totalSteps={3} showBack={true} showClose={false} />
        </div>

        <div className="flex-1 overflow-y-auto px-5 pt-2 pb-4">
          {/* Icon */}
          <div className="flex justify-center mb-5">
            <div
              className="w-20 h-20 rounded-3xl flex items-center justify-center text-4xl"
              style={{
                background: "linear-gradient(135deg, rgba(74,222,128,0.2), rgba(74,222,128,0.1))",
                border: "2px solid rgba(74,222,128,0.3)",
              }}
            >
              {newGoal.icon}
            </div>
          </div>

          {/* Title */}
          <div className="text-center mb-6">
            <h1 className="text-[24px] font-bold text-white">Here's your plan</h1>
            <p className="text-[14px] text-[#A1A1AA] mt-1">
              Based on your target and timeline
            </p>
          </div>

          {/* Summary Card */}
          <div className="rounded-2xl bg-[#1A1B22] border border-[#2A2B36] p-4 mb-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-[#A1A1AA]">Goal</span>
                <span className="text-[13px] font-semibold text-white">{newGoal.name}</span>
              </div>
              <div className="h-px bg-[#2A2B36]" />
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-[#A1A1AA]">Target</span>
                <span className="text-[13px] font-semibold text-white">£{newGoal.target.toLocaleString()}</span>
              </div>
              <div className="h-px bg-[#2A2B36]" />
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-[#A1A1AA]">Monthly saving</span>
                <span className="text-[13px] font-semibold text-[#A78BFF]">£{newGoal.monthlyTotal}/month</span>
              </div>
              <div className="h-px bg-[#2A2B36]" />
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-[#A1A1AA]">Timeline</span>
                <span className="text-[13px] font-semibold text-white">12 months</span>
              </div>
            </div>
          </div>

          {/* Progress Breakdown */}
          <ProgressBreakdown
            userContribution={260}
            optimisationPotential={22}
            interestEarned={18}
            monthlyTotal={282}
            variant="plan"
          />
        </div>

        {/* Always-visible CTAs */}
        <div
          className="flex-shrink-0 px-5 pt-3 pb-8 space-y-3"
          style={{ background: "linear-gradient(to top, #0F0F14 75%, transparent)" }}
        >
          <PrimaryButton onClick={() => { setNavDirection("forward"); router.push("/analyse"); }}>
            Looks good — Let's save
          </PrimaryButton>
          <SecondaryButton onClick={() => { setNavDirection("back"); router.push("/target-amount"); }}>
            Edit details
          </SecondaryButton>
        </div>
      </div>
    </SlidePageLayout>
  );
}
