"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { setNavDirection } from "@/lib/navDirection";
import SlidePageLayout from "@/components/layout/SlidePageLayout";
import TopBar from "@/components/layout/TopBar";
import GhostButton from "@/components/ui/GhostButton";

type ProgressStep = {
  label: string;
  status: "pending" | "active" | "complete";
  progress: number;
};

export default function AnalysePage() {
  const router = useRouter();

  const [steps, setSteps] = useState<ProgressStep[]>([
    { label: "Reading bank data", status: "complete", progress: 100 },
    { label: "Categorising transactions", status: "active", progress: 0 },
    { label: "Identifying subscriptions", status: "pending", progress: 0 },
  ]);

  const [ringProgress, setRingProgress] = useState(30);

  useEffect(() => {
    const t1 = setTimeout(() => {
      setSteps((prev) =>
        prev.map((s, i) => (i === 1 ? { ...s, progress: 70 } : s))
      );
      setRingProgress(65);
    }, 300);

    const t2 = setTimeout(() => {
      setSteps((prev) =>
        prev.map((s, i) => {
          if (i === 1) return { ...s, status: "complete", progress: 100 };
          if (i === 2) return { ...s, status: "active", progress: 40 };
          return s;
        })
      );
      setRingProgress(80);
    }, 1200);

    const t3 = setTimeout(() => {
      setSteps((prev) =>
        prev.map((s) => ({ ...s, status: "complete", progress: 100 }))
      );
      setRingProgress(100);
    }, 2200);

    const t4 = setTimeout(() => {
      setNavDirection("forward"); router.push("/make-easier");
    }, 2800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [router]);

  const size = 160;
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (ringProgress / 100) * circumference;

  return (
    <SlidePageLayout>
      <div className="flex flex-col flex-1 min-h-0">
        <div className="flex-shrink-0">
          <TopBar title="Analyse Spending" showClose={false} />
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="flex flex-col items-center px-5 pt-4 pb-8">
            {/* Animated ring */}
            <div className="relative mb-8">
              <div
                className="absolute inset-0 rounded-full animate-pulse-ring"
                style={{
                  background: "rgba(108, 43, 255, 0.1)",
                  margin: "-16px",
                }}
              />
              <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
                <circle
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke="#2A2B36"
                  strokeWidth={strokeWidth}
                />
                <circle
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke="url(#ringGrad)"
                  strokeWidth={strokeWidth}
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                  transform={`rotate(-90 ${size / 2} ${size / 2})`}
                  style={{ transition: "stroke-dashoffset 0.8s ease-out" }}
                />
                <defs>
                  <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6C2BFF" />
                    <stop offset="100%" stopColor="#4A6CFF" />
                  </linearGradient>
                </defs>
                <text
                  x={size / 2}
                  y={size / 2 - 6}
                  textAnchor="middle"
                  className="fill-white"
                  fontSize="22"
                  fontWeight="bold"
                  fontFamily="Inter, sans-serif"
                >
                  {ringProgress}%
                </text>
                <text
                  x={size / 2}
                  y={size / 2 + 14}
                  textAnchor="middle"
                  fill="#A1A1AA"
                  fontSize="10"
                  fontFamily="Inter, sans-serif"
                >
                  Analysed
                </text>
              </svg>
            </div>

            <h1 className="text-[22px] font-bold text-white text-center mb-2">
              Checking your subscriptions…
            </h1>
            <p className="text-[13px] text-[#A1A1AA] text-center leading-relaxed mb-2 max-w-[280px]">
              We're looking at your spending to find ways to help you reach your goal faster.
            </p>

            <div
              className="px-4 py-2 rounded-full mb-7 mt-1"
              style={{
                background: "rgba(108, 43, 255, 0.15)",
                border: "1px solid rgba(108, 43, 255, 0.25)",
              }}
            >
              <span className="text-[13px] font-semibold text-[#A78BFF]">
                Target Amount: £3,000
              </span>
            </div>

            <div className="w-full space-y-3 mb-6">
              {steps.map((step, i) => (
                <div key={i} className="rounded-2xl bg-[#1A1B22] border border-[#2A2B36] p-3.5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-medium text-white">{step.label}</span>
                    {step.status === "complete" ? (
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center"
                        style={{ background: "rgba(74,222,128,0.2)" }}
                      >
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M2 5L4 7L8 3" stroke="#4ADE80" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </div>
                    ) : step.status === "active" ? (
                      <span className="text-[11px] text-[#A78BFF]">{step.progress}%</span>
                    ) : (
                      <span className="text-[11px] text-[#52525B]">Pending</span>
                    )}
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[#2A2B36] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700 ease-out"
                      style={{
                        width: `${step.progress}%`,
                        background:
                          step.status === "complete"
                            ? "linear-gradient(to right, #4ADE80, #22c55e)"
                            : "linear-gradient(to right, #6C2BFF, #4A6CFF)",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[11px] text-[#52525B] text-center mb-4">
              We use read-only access — no data is shared.
            </p>

            <GhostButton onClick={() => { setNavDirection("forward"); router.push("/make-easier"); }} small>
              or don't make my goal easier...
            </GhostButton>
          </div>
        </div>
      </div>
    </SlidePageLayout>
  );
}
