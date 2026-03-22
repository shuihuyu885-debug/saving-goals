"use client";

interface InsightCardProps {
  rows: Array<{
    label: string;
    value: string;
    highlight?: boolean;
  }>;
  className?: string;
}

export default function InsightCard({ rows, className = "" }: InsightCardProps) {
  return (
    <div
      className={`rounded-2xl p-4 border border-[#2A2B36] bg-[#1A1B22] ${className}`}
    >
      {rows.map((row, i) => (
        <div key={i}>
          {i > 0 && <div className="h-px bg-[#2A2B36] my-2.5" />}
          <div className="flex items-center justify-between">
            <span className="text-[13px] text-[#A1A1AA] flex-1 pr-2">{row.label}</span>
            <span
              className={`text-[13px] font-semibold ${
                row.highlight ? "text-[#A78BFF]" : "text-white"
              }`}
            >
              {row.value}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
