"use client";

import { useRouter } from "next/navigation";
import { setNavDirection } from "@/lib/navDirection";
import SlidePageLayout from "@/components/layout/SlidePageLayout";
import TopBar from "@/components/layout/TopBar";
import PrimaryButton from "@/components/ui/PrimaryButton";
import GhostButton from "@/components/ui/GhostButton";
import SubscriptionItem from "@/components/goal/SubscriptionItem";
import ComparisonCard from "@/components/goal/ComparisonCard";
import { subscriptions } from "@/data/mockData";

export default function MakeEasierPage() {
  const router = useRouter();

  return (
    <SlidePageLayout>
      <div className="flex flex-col flex-1 min-h-0">

        {/* Top bar */}
        <div className="flex-shrink-0 bg-[#0F0F14]">
          <TopBar title="Make it easier" />
        </div>

        {/* Scrollable content area */}
        <div className="flex-1 overflow-y-auto px-5 pb-4">
          <div className="flex items-center gap-1.5 mb-3">
            <span className="text-[11px] font-bold text-[#A78BFF] tracking-widest uppercase">
              ✦ 3 WAYS TO SAVE MORE
            </span>
          </div>

          <h1 className="text-[24px] font-bold text-white mb-2">
            Make your goal easier
          </h1>
          <p className="text-[13px] text-[#A1A1AA] leading-relaxed mb-5">
            We found 3 ways to reduce your monthly requirement — subscriptions, smarter choices, and interest on your savings.
          </p>

          {/* Subscriptions Card */}
          <div className="rounded-2xl bg-[#1A1B22] border border-[#2A2B36] p-4 mb-4">
            <div className="flex items-center justify-between mb-1">
              <p className="text-[12px] font-semibold text-[#A1A1AA] uppercase tracking-wider">
                Subscriptions
              </p>
              <span
                className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                style={{
                  background: "rgba(245, 158, 11, 0.15)",
                  color: "#F59E0B",
                  border: "1px solid rgba(245, 158, 11, 0.2)",
                }}
              >
                Suggestions only
              </span>
            </div>

            <div
              className="rounded-xl p-2.5 mb-3 mt-2"
              style={{
                background: "rgba(74,222,128,0.05)",
                border: "1px solid rgba(74,222,128,0.15)",
              }}
            >
              <p className="text-[11px] text-[#4ADE80] leading-relaxed">
                ℹ️ These are suggestions only. We cannot change your subscriptions automatically — you stay in control.
              </p>
            </div>

            <div className="divide-y divide-[#2A2B36]">
              {subscriptions.map((sub) => (
                <SubscriptionItem key={sub.name} subscription={sub} />
              ))}
            </div>
          </div>

          <ComparisonCard originalAmount={300} reducedAmount={242} />
        </div>

        {/* Always-visible CTAs */}
        <div
          className="flex-shrink-0 px-5 pt-3 pb-8 space-y-3"
          style={{
            background: "linear-gradient(to top, #0F0F14 75%, transparent)",
          }}
        >
          <PrimaryButton onClick={() => { setNavDirection("forward"); router.push("/confirm"); }}>
            Use this Plan
          </PrimaryButton>
          <GhostButton onClick={() => { setNavDirection("forward"); router.push("/confirm"); }}>
            See all details
          </GhostButton>
        </div>

      </div>
    </SlidePageLayout>
  );
}
