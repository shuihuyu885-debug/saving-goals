"use client";

import ProgressBar from "@/components/ui/ProgressBar";

interface ComparisonCardProps {
  originalAmount: number;
  reducedAmount: number;
}

export default function ComparisonCard({
  originalAmount,
  reducedAmount,
}: ComparisonCardProps) {
  const originalPercent = 100;
  const reducedPercent = Math.round((reducedAmount / originalAmount) * 100);

  return (
    <div
      className="rounded-2xl p-4 border border-[#6C2BFF]/30"
      style={{
        background: "linear-gradient(145deg, #1E1230 0%, #15121F 100%)",
      }}
    >
      {/* Label */}
      <p className="text-[11px] font-semibold text-[#A78BFF] uppercase tracking-widest mb-3">
        Monthly Saving Required
      </p>

      {/* Amount comparison */}
      <div className="flex items-center gap-3 mb-4">
        <span className="text-[28px] font-bold text-[#52525B] line-through">
          £{originalAmount}
        </span>
        <div className="flex items-center gap-1">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M5 10H15M15 10L10 5M15 10L10 15" stroke="#4ADE80" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </div>
        <span className="text-[32px] font-bold text-white">
          £{reducedAmount}
          <span className="text-[18px] text-[#A1A1AA] font-medium">/month</span>
        </span>
      </div>

      {/* Progress bars comparison */}
      <div className="space-y-2">
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-[11px] text-[#52525B]">Before</span>
            <span className="text-[11px] text-[#52525B]">£{originalAmount}/mo</span>
          </div>
          <ProgressBar percent={originalPercent} height={6} color="purple" />
        </div>
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-[11px] text-[#4ADE80]">After optimisation</span>
            <span className="text-[11px] text-[#4ADE80]">£{reducedAmount}/mo</span>
          </div>
          <ProgressBar percent={reducedPercent} height={6} color="success" showGlow />
        </div>
      </div>

      {/* Savings badge */}
      <div
        className="mt-3 flex items-center gap-1.5 px-3 py-1.5 rounded-xl w-fit"
        style={{ background: "rgba(74, 222, 128, 0.1)", border: "1px solid rgba(74, 222, 128, 0.2)" }}
      >
        <span className="text-[#4ADE80] text-[12px] font-semibold">
          You save £{originalAmount - reducedAmount}/month
        </span>
      </div>
    </div>
  );
}
