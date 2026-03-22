"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getNavDirection } from "@/lib/navDirection";
import SheetLayout from "@/components/layout/SheetLayout";
import SlidePageLayout from "@/components/layout/SlidePageLayout";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { dashboardGoal, quickAmounts } from "@/data/mockData";

export default function AddMoneyPage() {
  const router = useRouter();
  const [Layout] = useState(() =>
    getNavDirection() === "back" ? SlidePageLayout : SheetLayout
  );
  const [amount, setAmount] = useState(0);
  const [selectedQuick, setSelectedQuick] = useState<number | null>(null);

  const handleQuickAmount = (val: number) => {
    setAmount(val);
    setSelectedQuick(val);
  };

  return (
    <Layout>
      <div className="flex-1 overflow-y-auto">
        {/* Purple gradient decoration */}
        <div
          className="absolute top-0 left-0 right-0 h-28 pointer-events-none"
          style={{
            background: "linear-gradient(180deg, rgba(108, 43, 255, 0.2) 0%, transparent 100%)",
          }}
        />

        {/* Close + Title */}
        <div className="relative flex items-center justify-between px-5 pt-2 pb-3">
          <h2 className="text-[18px] font-bold text-white">Add Money</h2>
          <button
            onClick={() => router.back()}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-[#1A1B22] border border-[#2A2B36] active:opacity-70"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M12 4L4 12M4 4L12 12" stroke="#A1A1AA" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="px-5 pb-8 relative">
          {/* Goal mini card */}
          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#1A1B22] border border-[#2A2B36] mb-5">
            <div className="w-10 h-10 rounded-xl bg-[#21222C] flex items-center justify-center text-xl">
              {dashboardGoal.icon}
            </div>
            <div>
              <p className="text-[14px] font-semibold text-white">{dashboardGoal.name}</p>
              <p className="text-[12px] text-[#A1A1AA]">
                £{dashboardGoal.saved.toLocaleString()} saved
              </p>
            </div>
          </div>

          {/* Amount display */}
          <div className="text-center mb-5">
            <label className="block text-[11px] font-semibold text-[#A1A1AA] uppercase tracking-widest mb-3">
              Amount
            </label>
            <div className="flex items-center justify-center gap-1">
              <span className="text-[40px] font-bold text-[#A78BFF]">£</span>
              <span className="text-[52px] font-bold text-white leading-none">
                {amount}
              </span>
            </div>
          </div>

          {/* Quick amounts */}
          <div className="grid grid-cols-4 gap-2 mb-5">
            {quickAmounts.map((val) => (
              <button
                key={val}
                onClick={() => handleQuickAmount(val)}
                className="py-3 rounded-2xl text-[14px] font-semibold transition-all duration-150 active:scale-95"
                style={{
                  background:
                    selectedQuick === val
                      ? "linear-gradient(135deg, #6C2BFF, #4A6CFF)"
                      : "#1A1B22",
                  border:
                    selectedQuick === val
                      ? "none"
                      : "1px solid #2A2B36",
                  color: selectedQuick === val ? "white" : "#A1A1AA",
                  boxShadow:
                    selectedQuick === val
                      ? "0 2px 12px rgba(108,43,255,0.3)"
                      : "none",
                }}
              >
                £{val}
              </button>
            ))}
          </div>

          {/* Balance */}
          <p className="text-center text-[12px] text-[#A1A1AA] mb-5">
            Available:{" "}
            <span className="text-white font-semibold">£1,240.00</span>
          </p>

          {/* Confirm button */}
          <PrimaryButton
            onClick={() => router.push("/dashboard")}
            disabled={amount <= 0}
          >
            Confirm Transfer
            {amount > 0 && (
              <span className="text-white/80">— £{amount}</span>
            )}
          </PrimaryButton>
        </div>
      </div>
    </Layout>
  );
}
