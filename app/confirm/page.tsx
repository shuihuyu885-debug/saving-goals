"use client";

import { useRouter } from "next/navigation";
import { setNavDirection } from "@/lib/navDirection";
import SlidePageLayout from "@/components/layout/SlidePageLayout";
import TopBar from "@/components/layout/TopBar";
import PrimaryButton from "@/components/ui/PrimaryButton";
import SecondaryButton from "@/components/ui/SecondaryButton";
import { newGoal } from "@/data/mockData";

export default function ConfirmPage() {
  const router = useRouter();

  return (
    <SlidePageLayout>
      <div className="flex flex-col flex-1 min-h-0">

        {/* Top bar */}
        <div className="flex-shrink-0 bg-[#0F0F14]">
          <TopBar title="Confirm Plan" />
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-5 pb-4">
          {/* Title */}
          <div className="mb-5">
            <h1 className="text-[24px] font-bold text-white mb-1.5">
              Review your goal plan
            </h1>
            <p className="text-[13px] text-[#A1A1AA]">
              Confirm to activate your goal and start saving.
            </p>
          </div>

          {/* Goal icon */}
          <div className="flex justify-center mb-5">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
              style={{
                background: "linear-gradient(135deg, rgba(108,43,255,0.2), rgba(74,108,255,0.2))",
                border: "1.5px solid rgba(108,43,255,0.3)",
              }}
            >
              {newGoal.icon}
            </div>
          </div>

          {/* Summary Card */}
          <div className="rounded-2xl bg-[#1A1B22] border border-[#2A2B36] p-4 mb-4">
            <p className="text-[12px] font-semibold text-[#A1A1AA] uppercase tracking-widest mb-3">
              Goal Summary
            </p>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-[#A1A1AA]">Goal Name</span>
                <span className="text-[13px] font-semibold text-white">{newGoal.name}</span>
              </div>
              <div className="h-px bg-[#2A2B36]" />
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-[#A1A1AA]">Target</span>
                <span className="text-[13px] font-semibold text-white">
                  £{newGoal.target.toLocaleString()}
                </span>
              </div>
              <div className="h-px bg-[#2A2B36]" />
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-[#A1A1AA]">Monthly from you</span>
                <span className="text-[13px] font-semibold text-white">
                  £{newGoal.userContribution}/month
                </span>
              </div>
              <div className="h-px bg-[#2A2B36]" />
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-[#A1A1AA]">Optimisation</span>
                <span className="text-[13px] font-semibold text-[#4ADE80]">
                  Up to £{newGoal.optimisationSavings}/month suggested
                </span>
              </div>
              <div className="h-px bg-[#2A2B36]" />
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-[#A1A1AA]">Interest</span>
                <span className="text-[13px] font-semibold text-[#4A6CFF]">
                  ~£{newGoal.interestEarned}/month
                </span>
              </div>
              <div className="h-px bg-[#2A2B36]" />
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-bold text-white">Total</span>
                <span className="text-[14px] font-bold text-white">
                  £{newGoal.monthlyTotal}/month
                </span>
              </div>
            </div>
          </div>

          {/* Opt Note */}
          <div
            className="rounded-2xl p-4 mb-4"
            style={{
              background: "rgba(108, 43, 255, 0.1)",
              border: "1px solid rgba(167, 139, 255, 0.25)",
            }}
          >
            <div className="flex items-start gap-2.5">
              <span className="text-[#A78BFF] text-[16px] flex-shrink-0 mt-0.5">ℹ️</span>
              <p className="text-[12px] text-[#A78BFF] leading-relaxed">
                Subscription optimisations are not applied automatically — you stay in control of all changes to your subscriptions.
              </p>
            </div>
          </div>

          {/* Legal text */}
          <p className="text-[11px] text-[#52525B] text-center leading-relaxed">
            By confirming, you agree to our{" "}
            <button
              onClick={() => router.push("/legal")}
              className="text-[#A78BFF] underline"
            >
              saving terms
            </button>
            . Funds are held securely.
          </p>
        </div>

        {/* Always-visible CTAs */}
        <div
          className="flex-shrink-0 px-5 pt-3 pb-8 space-y-3"
          style={{ background: "linear-gradient(to top, #0F0F14 75%, transparent)" }}
        >
          <PrimaryButton onClick={() => { setNavDirection("forward"); router.push("/goal-created"); }}>
            Confirm
          </PrimaryButton>
          <SecondaryButton
            onClick={() => { setNavDirection("back"); router.push("/make-easier"); }}
            variant="blue"
          >
            Edit Details
          </SecondaryButton>
        </div>

      </div>
    </SlidePageLayout>
  );
}
