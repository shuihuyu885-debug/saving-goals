"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { setNavDirection } from "@/lib/navDirection";
import SlidePageLayout from "@/components/layout/SlidePageLayout";
import TopBar from "@/components/layout/TopBar";
import PrimaryButton from "@/components/ui/PrimaryButton";
import SecondaryButton from "@/components/ui/SecondaryButton";
import { legalText } from "@/data/mockData";

export default function LegalPage() {
  const router = useRouter();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToTop = () => {
    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const sections = legalText.split("\n\n").filter(Boolean);

  return (
    <SlidePageLayout>
      <div className="flex flex-col flex-1 min-h-0">

        {/* Top bar */}
        <div className="flex-shrink-0">
          <TopBar title="Legal Documents" />
        </div>

        {/* Scrollable content */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 pb-4">
          <div className="mb-6">
            <p className="text-[11px] font-semibold text-[#A1A1AA] uppercase tracking-widest mb-1">
              Agreement
            </p>
            <h1 className="text-[22px] font-bold text-white mb-1">Terms of Service</h1>
            <p className="text-[12px] text-[#52525B]">
              Effective date: {new Date().toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" })}
            </p>
          </div>

          <div className="space-y-4">
            {sections.map((section, i) => {
              const isBold = section.startsWith("**");
              const text = section.replace(/\*\*/g, "");
              return (
                <div key={i}>
                  {isBold ? (
                    <h2 className="text-[15px] font-bold text-white mt-4 mb-1">{text}</h2>
                  ) : (
                    <p className="text-[13px] text-[#A1A1AA] leading-relaxed">{text}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Always-visible bottom actions */}
        <div
          className="flex-shrink-0 px-5 pb-8 pt-4 space-y-3"
          style={{
            background: "linear-gradient(to top, #0F0F14 70%, transparent)",
          }}
        >
          <PrimaryButton onClick={() => { setNavDirection("forward"); router.push("/confirm"); }}>
            Accept & Continue
          </PrimaryButton>
          <SecondaryButton onClick={scrollToTop}>
            Scroll to Top
          </SecondaryButton>
        </div>

      </div>
    </SlidePageLayout>
  );
}
