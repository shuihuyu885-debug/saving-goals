"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import FullScreenTransition from "@/components/layout/FullScreenTransition";
import { newGoal } from "@/data/mockData";

export default function GoalCreatedPage() {
  const router = useRouter();
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          clearInterval(interval);
          router.push("/dashboard");
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [router]);

  return (
    <FullScreenTransition>
      <div
        className="flex-1 flex flex-col items-center justify-center px-6 text-center relative overflow-hidden"
        style={{
          background: "linear-gradient(160deg, #6C2BFF 0%, #4A6CFF 50%, #1a1b8a 100%)",
        }}
      >
        {/* Background decoration */}
        <div
          className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-20 pointer-events-none"
          style={{
            background: "radial-gradient(circle, #A78BFF 0%, transparent 70%)",
            transform: "translate(30%, -30%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-15 pointer-events-none"
          style={{
            background: "radial-gradient(circle, #4A6CFF 0%, transparent 70%)",
            transform: "translate(-30%, 30%)",
          }}
        />

        {/* Content */}
        <div className="relative z-10 animate-fade-in">
          <div className="text-[64px] mb-4">🎉</div>

          <h1 className="text-[32px] font-bold text-white mb-2 leading-tight">
            You're all set!
          </h1>
          <p className="text-[16px] text-white/80 mb-8">
            Your goal just got easier
          </p>

          <div
            className="rounded-3xl p-5 mb-6 w-full max-w-[300px]"
            style={{
              background: "rgba(0, 0, 0, 0.3)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255, 255, 255, 0.15)",
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-lg">{newGoal.icon}</span>
                <span className="text-[14px] font-semibold text-white">{newGoal.name}</span>
              </div>
              <span className="text-[13px] font-medium text-white/80">
                £{newGoal.monthlyTotal}/month total
              </span>
            </div>
            <div className="h-px bg-white/15 mb-3" />
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-white/70">Your contribution</span>
              <span className="text-[13px] font-semibold text-white">
                £{newGoal.userContribution}/month
              </span>
            </div>
          </div>

          <p className="text-[20px] font-bold text-white mb-2">
            You only need £{newGoal.userContribution}/month
          </p>
          <p className="text-[13px] text-white/60">
            Continuing in {countdown}s...
          </p>

          <div className="flex items-center justify-center gap-2 mt-4">
            {[3, 2, 1].map((n) => (
              <div
                key={n}
                className="w-2 h-2 rounded-full transition-all duration-300"
                style={{
                  background: countdown >= n ? "white" : "rgba(255,255,255,0.3)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </FullScreenTransition>
  );
}
