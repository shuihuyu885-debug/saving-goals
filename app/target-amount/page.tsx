"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { setNavDirection } from "@/lib/navDirection";
import SlidePageLayout from "@/components/layout/SlidePageLayout";
import StepHeader from "@/components/goal/StepHeader";
import PrimaryButton from "@/components/ui/PrimaryButton";

/* ─────────────── Toggle ─────────────── */
function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      aria-pressed={on}
      className="relative flex-shrink-0 h-[28px] w-[51px] rounded-full transition-all duration-200 active:scale-95"
      style={{
        background: on
          ? "linear-gradient(to right, #6C2BFF, #4A6CFF)"
          : "#3A3B46",
        boxShadow: "inset 0 2px 6px rgba(0,0,0,0.25)",
      }}
    >
      <span
        className="absolute top-[3px] h-[22px] w-[22px] rounded-full bg-white transition-all duration-200"
        style={{
          left: on ? "calc(100% - 25px)" : "3px",
          boxShadow: "2px 1px 6px rgba(0,0,0,0.3)",
        }}
      />
    </button>
  );
}

/* ─────────────── Calendar overlay ─────────────── */
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEK_DAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

function CalendarPicker({
  title,
  initialDate,
  onDone,
  onClose,
}: {
  title: string;
  initialDate: Date | null;
  onDone: (date: Date) => void;
  onClose: () => void;
}) {
  const now = new Date();
  const [viewYear, setViewYear] = useState(
    initialDate ? initialDate.getFullYear() : now.getFullYear()
  );
  const [viewMonth, setViewMonth] = useState(
    initialDate ? initialDate.getMonth() : now.getMonth()
  );
  const [selected, setSelected] = useState<Date | null>(initialDate);

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate();
  const firstDow = (new Date(viewYear, viewMonth, 1).getDay() + 6) % 7;

  type Cell = { day: number; kind: "prev" | "cur" | "next" };
  const cells: Cell[] = [];
  for (let i = 0; i < firstDow; i++)
    cells.push({ day: daysInPrevMonth - firstDow + 1 + i, kind: "prev" });
  for (let d = 1; d <= daysInMonth; d++)
    cells.push({ day: d, kind: "cur" });
  while (cells.length % 7 !== 0)
    cells.push({ day: cells.length - firstDow - daysInMonth + 1, kind: "next" });

  const rows: Cell[][] = [];
  for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7));

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };

  const isSelected = (c: Cell) =>
    c.kind === "cur" &&
    selected !== null &&
    selected.getDate() === c.day &&
    selected.getMonth() === viewMonth &&
    selected.getFullYear() === viewYear;

  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-[#0F0F14]">
      {/* Gradient background header */}
      <div
        className="absolute inset-x-0 top-0 h-48 pointer-events-none"
        style={{
          background:
            "linear-gradient(206deg, rgb(30,19,64) 1.5%, rgb(15,15,20) 99%)",
          borderBottom: "1px solid rgba(108,43,255,0.2)",
        }}
      />

      {/* Top bar */}
      <div className="relative flex items-center justify-between px-5 pt-12 pb-3">
        <div className="w-9" />
        <span className="text-[17px] font-bold text-white">{title}</span>
        <button
          onClick={onClose}
          className="w-9 h-9 flex items-center justify-center rounded-full bg-[#1A1B22] border border-[#2A2B36] active:opacity-70 transition-opacity"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M11 3L3 11M3 3L11 11" stroke="#A1A1AA" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {/* Month navigation */}
      <div className="relative flex items-center justify-between px-5 py-3">
        <span className="text-[18px] font-semibold text-white uppercase tracking-wide">
          {MONTH_NAMES[viewMonth]} {viewYear}
        </span>
        <div className="flex gap-1">
          <button
            onClick={prevMonth}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-[#1A1B22] border border-[#2A2B36] active:opacity-70 transition-opacity"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M9 11L5 7L9 3" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
          <button
            onClick={nextMonth}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-[#1A1B22] border border-[#2A2B36] active:opacity-70 transition-opacity"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M5 11L9 7L5 3" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Weekday headers */}
      <div className="relative grid grid-cols-7 px-3 mb-1">
        {WEEK_DAYS.map((d) => (
          <div
            key={d}
            className="flex items-center justify-center py-2 text-[12px] font-semibold text-white"
          >
            {d}
          </div>
        ))}
      </div>

      {/* Date grid */}
      <div className="relative flex-1 px-3 overflow-hidden">
        {rows.map((row, ri) => (
          <div key={ri} className="grid grid-cols-7">
            {row.map((cell, ci) => {
              const active = isSelected(cell);
              const inactive = cell.kind !== "cur";
              return (
                <button
                  key={ci}
                  onClick={() =>
                    !inactive &&
                    setSelected(new Date(viewYear, viewMonth, cell.day))
                  }
                  disabled={inactive}
                  className="flex items-center justify-center py-1"
                >
                  <span
                    className="w-9 h-9 flex items-center justify-center rounded-full text-[12px] font-bold transition-all duration-150"
                    style={{
                      background: active ? "white" : "transparent",
                      border: active
                        ? "none"
                        : `1.5px solid ${inactive ? "#5D5D6D" : "rgba(255,255,255,0.85)"}`,
                      color: active ? "#0F0F14" : inactive ? "#5D5D6D" : "white",
                    }}
                  >
                    {cell.day}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* DONE button */}
      <div className="relative px-5 pb-10 pt-4">
        <PrimaryButton
          onClick={() => selected && onDone(selected)}
          disabled={!selected}
        >
          DONE
        </PrimaryButton>
      </div>
    </div>
  );
}

/* ─────────────── Page ─────────────── */
const FORMAT_DATE = (d: Date) =>
  d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default function TargetAmountPage() {
  const router = useRouter();
  const [amount, setAmount] = useState("3000");

  const [targetDateOn, setTargetDateOn] = useState(false);
  const [targetDate, setTargetDate] = useState<Date | null>(null);

  const [lockPotOn, setLockPotOn] = useState(false);
  const [lockDate, setLockDate] = useState<Date | null>(null);

  const [calendarOpen, setCalendarOpen] = useState<"target" | "lock" | null>(null);

  const numericAmount = parseFloat(amount.replace(/,/g, "")) || 0;

  const handleTargetToggle = () => {
    const next = !targetDateOn;
    setTargetDateOn(next);
    if (next) setCalendarOpen("target");
  };

  const handleLockToggle = () => {
    const next = !lockPotOn;
    setLockPotOn(next);
    if (next) setCalendarOpen("lock");
  };

  const handleCalendarDone = (date: Date) => {
    if (calendarOpen === "target") setTargetDate(date);
    if (calendarOpen === "lock") setLockDate(date);
    setCalendarOpen(null);
  };

  const handleCalendarClose = () => {
    if (calendarOpen === "target" && !targetDate) setTargetDateOn(false);
    if (calendarOpen === "lock" && !lockDate) setLockPotOn(false);
    setCalendarOpen(null);
  };

  return (
    <>
      <SlidePageLayout>
        <div className="flex flex-col flex-1 min-h-0">
          <div className="flex-shrink-0">
            <StepHeader step={2} totalSteps={3} showBack={true} showClose={false} />
          </div>

          <div className="flex-1 overflow-y-auto px-5 pt-2 pb-8">
            <div className="flex flex-col gap-5">
              {/* Title */}
              <div>
                <h1 className="text-[26px] font-extrabold text-white leading-tight tracking-tight mb-1">
                  Target your<br />
                  Goal Amount<span className="text-[#A78BFF]">✦</span>
                </h1>
                <p className="text-[14px] text-[#A1A1AA]">How much would you like to save?</p>
              </div>

              {/* Amount input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-semibold text-[#A1A1AA] uppercase tracking-widest">
                  Target Amount
                </label>
                <div
                  className="rounded-2xl px-4 h-[64px] flex items-center gap-1"
                  style={{
                    background: "#21222C",
                    border: "1px solid #2A2B36",
                  }}
                >
                  <span className="text-[28px] font-bold text-[#A1A1AA]">£</span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0"
                    inputMode="numeric"
                    className="flex-1 text-[36px] font-extrabold text-white bg-transparent outline-none border-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none tracking-tight"
                  />
                </div>
              </div>

              {/* Target date toggle */}
              <div
                className="rounded-[12px] px-4 h-[52px] flex items-center justify-between"
                style={{ background: "#21222C", border: "1px solid #2A2B36" }}
              >
                <div className="flex flex-col">
                  <span className="text-[14px] font-medium text-[#A1A1AA]">Target date</span>
                  {targetDateOn && targetDate && (
                    <span className="text-[11px] text-[#A78BFF] mt-0.5">{FORMAT_DATE(targetDate)}</span>
                  )}
                </div>
                <Toggle on={targetDateOn} onToggle={handleTargetToggle} />
              </div>

              {/* Lock this pot toggle */}
              <div
                className="rounded-[12px] px-4 h-[52px] flex items-center justify-between"
                style={{ background: "#21222C", border: "1px solid #2A2B36" }}
              >
                <div className="flex flex-col">
                  <span className="text-[14px] font-medium text-[#A1A1AA]">Lock this pot</span>
                  {lockPotOn && lockDate && (
                    <span className="text-[11px] text-[#A78BFF] mt-0.5">{FORMAT_DATE(lockDate)}</span>
                  )}
                </div>
                <Toggle on={lockPotOn} onToggle={handleLockToggle} />
              </div>

              {/* CTA */}
              <PrimaryButton
                onClick={() => { setNavDirection("forward"); router.push("/plan-review"); }}
                disabled={numericAmount <= 0}
              >
                Next
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M7 5L11 9L7 13" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </PrimaryButton>
            </div>
          </div>
        </div>
      </SlidePageLayout>

      {/* Calendar overlay — z-[60] sits above the SlidePageLayout z-50 */}
      {calendarOpen && (
        <CalendarPicker
          title={calendarOpen === "lock" ? "Lock This Pot till" : "Target date till"}
          initialDate={calendarOpen === "target" ? targetDate : lockDate}
          onDone={handleCalendarDone}
          onClose={handleCalendarClose}
        />
      )}
    </>
  );
}
