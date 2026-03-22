"use client";

interface ProgressBreakdownProps {
  userContribution: number;
  optimisationPotential: number;
  interestEarned: number;
  monthlyTotal: number;
  variant?: "default" | "plan";
}

export default function ProgressBreakdown({
  userContribution,
  optimisationPotential,
  interestEarned,
  monthlyTotal,
  variant = "default",
}: ProgressBreakdownProps) {
  return (
    <div className="rounded-2xl bg-[#1A1B22] border border-[#2A2B36] p-4">
      <p className="text-[13px] font-semibold text-[#A1A1AA] mb-3 uppercase tracking-wider">
        How we'll get there
      </p>

      {variant === "plan" ? (
        <>
          {/* Plan view */}
          <div className="flex items-center justify-between py-2.5">
            <span className="text-[14px] text-[#A1A1AA]">You contribute</span>
            <span className="text-[14px] font-semibold text-white">£{userContribution}/month</span>
          </div>
          <div className="flex items-center justify-between py-2.5">
            <span className="text-[14px] text-[#A1A1AA]">Optimisation savings</span>
            <span className="text-[14px] font-semibold text-[#4ADE80]">+£{optimisationPotential}/month</span>
          </div>
          <div className="h-px bg-[#2A2B36] my-1" />
          <div className="flex items-center justify-between py-2.5">
            <span className="text-[14px] font-semibold text-white">Total</span>
            <span className="text-[14px] font-bold text-white">£{monthlyTotal}/month</span>
          </div>
          <p className="text-[11px] text-[#52525B] mt-1">(estimated)</p>
        </>
      ) : (
        <>
          {/* Dashboard view */}
          <div className="flex items-center justify-between py-2.5">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#6C2BFF]" />
              <span className="text-[14px] text-[#A1A1AA]">You contribute</span>
            </div>
            <span className="text-[14px] font-semibold text-white">£{userContribution}/mo</span>
          </div>
          <div className="flex items-center justify-between py-2.5">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#4ADE80]" />
              <span className="text-[14px] text-[#A1A1AA]">Optimisation potential</span>
            </div>
            <span className="text-[14px] font-semibold text-[#4ADE80]">
              up to +£{optimisationPotential}/mo
            </span>
          </div>
          <div className="flex items-center justify-between py-2.5">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#4A6CFF]" />
              <span className="text-[14px] text-[#A1A1AA]">Interest earned</span>
            </div>
            <span className="text-[14px] font-semibold text-[#4A6CFF]">+£{interestEarned}/mo</span>
          </div>
          <div className="h-px bg-[#2A2B36] my-1" />
          <div className="flex items-center justify-between py-2.5">
            <span className="text-[14px] font-bold text-white">Total</span>
            <span className="text-[14px] font-bold text-white">£{monthlyTotal}/month</span>
          </div>
        </>
      )}
    </div>
  );
}
