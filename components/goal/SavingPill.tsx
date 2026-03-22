"use client";

interface SavingPillProps {
  text: string;
  savings: string;
  onClick?: () => void;
}

export default function SavingPill({ text, savings, onClick }: SavingPillProps) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between px-4 py-3 rounded-2xl active:opacity-80 transition-opacity text-left"
      style={{
        background: "linear-gradient(to right, rgba(245, 158, 11, 0.15), rgba(239, 140, 34, 0.1))",
        border: "1px solid rgba(245, 158, 11, 0.25)",
      }}
    >
      <div className="flex items-center gap-2.5 flex-1">
        <span className="text-[16px]">💡</span>
        <div>
          <p className="text-[12px] font-semibold text-[#F59E0B]">{text}</p>
          <p className="text-[11px] text-[#A1A1AA]">{savings}</p>
        </div>
      </div>
      <div className="flex items-center gap-1 text-[#F59E0B] flex-shrink-0 ml-2">
        <span className="text-[11px] font-medium">View details</span>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M5 3L9 7L5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
    </button>
  );
}
