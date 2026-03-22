"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { setNavDirection, getNavDirection } from "@/lib/navDirection";
import SheetLayout from "@/components/layout/SheetLayout";
import SlidePageLayout from "@/components/layout/SlidePageLayout";
import Chip from "@/components/ui/Chip";
import PrimaryButton from "@/components/ui/PrimaryButton";

const Q1Options = ["5–7 days", "7–10 days", "10+ days"];
const Q2Options = ["Just me", "2 people", "Family / group"];
const Q3Options = ["Yes, add 10%", "No, keep it tight"];

const costBreakdown = [
  { label: "Flights", amount: 800 },
  { label: "Hotels", amount: 700 },
  { label: "Daily Budget", amount: 1200 },
  { label: "Activities", amount: 300 },
];

// 0 = questions only  1 = typing indicator  2 = AI summary + Q3 visible
type Phase = 0 | 1 | 2;

export default function AiChatPage() {
  const router = useRouter();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [Layout] = useState(() =>
    getNavDirection() === "back" ? SlidePageLayout : SheetLayout
  );

  const [q1Answer, setQ1Answer] = useState("7–10 days");
  const [q2Answer, setQ2Answer] = useState("2 people");
  const [q3Answer, setQ3Answer] = useState("Yes, add 10%");
  const [phase, setPhase] = useState<Phase>(0);

  const total = costBreakdown.reduce((s, r) => s + r.amount, 0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 2000);
    const t2 = setTimeout(() => setPhase(2), 3400);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  // Auto-scroll to bottom when new messages appear
  useEffect(() => {
    if (phase >= 1) {
      setTimeout(() => {
        scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
      }, 80);
    }
  }, [phase]);

  return (
    <Layout>
      <div className="flex flex-col flex-1 min-h-0">

        {/* Purple gradient top */}
        <div
          className="absolute top-0 left-0 right-0 h-40 pointer-events-none z-0"
          style={{ background: "linear-gradient(180deg, rgba(108, 43, 255, 0.25) 0%, transparent 100%)" }}
        />

        {/* Top Bar */}
        <div className="relative flex-shrink-0 flex items-center justify-between px-5 pt-4 pb-4 z-10">
          <div className="w-9 h-9" />
          <div className="flex items-center gap-1.5">
            <span className="text-[16px] font-semibold text-white">Emma AI</span>
            <span className="text-[14px]">✨</span>
          </div>
          <button
            onClick={() => router.push("/home")}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-[#1A1B22]/80 border border-[#2A2B36] active:opacity-70"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M12 4L4 12M4 4L12 12" stroke="#A1A1AA" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Step dots */}
        <div className="relative flex-shrink-0 flex items-center justify-center gap-2 pb-4 z-10">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-2 rounded-full transition-all duration-500"
              style={{
                width: (phase < 2 && i === 0) || (phase >= 2 && i === 1) ? "24px" : "8px",
                background: i <= (phase >= 2 ? 1 : 0)
                  ? "linear-gradient(to right, #6C2BFF, #4A6CFF)"
                  : "#2A2B36",
              }}
            />
          ))}
        </div>

        {/* Chat thread */}
        <div ref={scrollRef} className="relative flex-1 overflow-y-auto z-10">
          <div className="px-4 space-y-3 pb-4">

            {/* User bubble */}
            <div className="flex justify-end">
              <div
                className="px-4 py-3 rounded-2xl rounded-tr-sm max-w-[70%]"
                style={{
                  background: "rgba(108, 43, 255, 0.15)",
                  border: "1px solid rgba(167, 139, 255, 0.3)",
                }}
              >
                <p className="text-[14px] text-white font-medium">Japan Trip 2025</p>
              </div>
            </div>

            {/* AI intro */}
            <AiCard>
              <p className="text-[14px] text-white leading-relaxed">
                Amazing choice! Japan in April is stunning. Let me help you plan this with a few quick questions.
              </p>
            </AiCard>

            {/* Q1 */}
            <QuestionCard title="How long are you planning to travel?">
              <div className="flex flex-wrap gap-2">
                {Q1Options.map((opt) => (
                  <Chip key={opt} label={opt} active={q1Answer === opt} onClick={() => setQ1Answer(opt)} size="sm" />
                ))}
              </div>
            </QuestionCard>

            {/* Q2 */}
            <QuestionCard title="How many people are travelling?">
              <div className="flex flex-wrap gap-2">
                {Q2Options.map((opt) => (
                  <Chip key={opt} label={opt} active={q2Answer === opt} onClick={() => setQ2Answer(opt)} size="sm" />
                ))}
              </div>
            </QuestionCard>

            {/* Typing indicator */}
            {phase >= 1 && (
              <div
                className="rounded-2xl px-4 py-3 border border-[#2A2B36] bg-[#1A1B22] w-fit"
                style={{ animation: phase === 2 ? "none" : undefined }}
              >
                <div className="flex items-center gap-1.5">
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-[#A78BFF]"
                        style={{
                          animation: phase === 1 ? `bounce 1.2s ease-in-out ${i * 0.2}s infinite` : "none",
                          opacity: phase === 2 ? 0.4 : 1,
                        }}
                      />
                    ))}
                  </div>
                  <span className="text-[12px] text-[#A1A1AA]">
                    {phase === 1 ? "Emma is thinking..." : "Emma"}
                  </span>
                </div>
              </div>
            )}

            {/* AI follow-up summary */}
            {phase >= 2 && (
              <>
                <AiCard>
                  <p className="text-[14px] text-white leading-relaxed">
                    Based on <span className="text-[#A78BFF] font-medium">{q2Answer.toLowerCase()}</span> staying{" "}
                    <span className="text-[#A78BFF] font-medium">{q1Answer.toLowerCase()}</span> in Japan, here's my cost estimate:
                  </p>
                </AiCard>

                {/* Cost breakdown */}
                <div className="rounded-2xl p-4 bg-[#1A1B22] border border-[#2A2B36]">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[15px] font-semibold text-white">Estimated Cost</span>
                    <span
                      className="px-2 py-1 rounded-full text-[10px] font-semibold"
                      style={{
                        background: "rgba(245, 158, 11, 0.15)",
                        color: "#F59E0B",
                        border: "1px solid rgba(245, 158, 11, 0.2)",
                      }}
                    >
                      Estimate
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {costBreakdown.map((row) => (
                      <div key={row.label} className="flex items-center justify-between">
                        <span className="text-[13px] text-[#A1A1AA]">{row.label}</span>
                        <span className="text-[13px] font-medium text-white">£{row.amount.toLocaleString()}</span>
                      </div>
                    ))}
                    <div className="h-px bg-[#2A2B36] my-1" />
                    <div className="flex items-center justify-between">
                      <span className="text-[14px] font-bold text-white">Total</span>
                      <span className="text-[16px] font-bold text-white">£{total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Q3 */}
                <QuestionCard title="Would you like a 10% safety buffer?">
                  <div className="flex flex-wrap gap-2">
                    {Q3Options.map((opt) => (
                      <Chip key={opt} label={opt} active={q3Answer === opt} onClick={() => setQ3Answer(opt)} size="sm" />
                    ))}
                  </div>
                </QuestionCard>
              </>
            )}
          </div>
        </div>

        {/* CTA — appears after AI summary */}
        {phase >= 2 && (
          <div className="flex-shrink-0 px-4 pt-3 pb-3"
            style={{ background: "linear-gradient(to top, #0F0F14 70%, transparent)" }}
          >
            <PrimaryButton onClick={() => { setNavDirection("forward"); router.push("/analyse"); }}>
              Looks good — Let's save
            </PrimaryButton>
          </div>
        )}

        {/* Input bar */}
        <div className="relative flex-shrink-0 bg-[#0F0F14] border-t border-[#2A2B36] px-4 py-3 z-10">
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-[#1A1B22] rounded-2xl border border-[#2A2B36] px-4 py-3">
              <input
                type="text"
                placeholder="Type here..."
                className="w-full text-[14px] text-white placeholder-[#52525B] bg-transparent outline-none"
              />
            </div>
            <button
              className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #6C2BFF, #4A6CFF)" }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M9 2C7.34 2 6 3.34 6 5V9C6 10.66 7.34 12 9 12C10.66 12 12 10.66 12 9V5C12 3.34 10.66 2 9 2Z" fill="white" />
                <path d="M4 9C4 11.76 6.24 14 9 14C11.76 14 14 11.76 14 9" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M9 14V16" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <p className="text-center text-[11px] text-[#52525B] mt-2">or speak…</p>
        </div>

      </div>

      <style jsx>{`
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-4px); }
        }
      `}</style>
    </Layout>
  );
}

function AiCard({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="rounded-2xl p-4 border border-[#6C2BFF]/30"
      style={{ background: "rgba(108, 43, 255, 0.08)" }}
    >
      <div className="flex items-center gap-2 mb-2">
        <div
          className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] flex-shrink-0"
          style={{ background: "linear-gradient(135deg, #6C2BFF, #4A6CFF)" }}
        >
          ✨
        </div>
        <span className="text-[12px] font-semibold text-[#A78BFF]">Emma AI</span>
      </div>
      {children}
    </div>
  );
}

function QuestionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl p-4 bg-[#1A1B22] border border-[#2A2B36]">
      <p className="text-[14px] font-medium text-white mb-3">{title}</p>
      {children}
    </div>
  );
}
