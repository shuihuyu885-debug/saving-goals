"use client";

import { useRouter } from "next/navigation";
import { setNavDirection } from "@/lib/navDirection";

interface StepHeaderProps {
  step: number;
  totalSteps: number;
  onBack?: () => void;
  onClose?: () => void;
  closeHref?: string;
  showBack?: boolean;
  showClose?: boolean;
}

export default function StepHeader({
  step,
  totalSteps,
  onBack,
  onClose,
  closeHref = "/home",
  showBack = true,
  showClose = true,
}: StepHeaderProps) {
  const router = useRouter();

  const handleBack = () => {
    setNavDirection("back");
    if (onBack) onBack();
    else router.back();
  };

  const handleClose = () => {
    if (onClose) onClose();
    else router.push(closeHref);
  };

  return (
    <div className="flex items-center gap-3 px-5 py-4">
      {/* Back button */}
      {showBack ? (
        <button
          onClick={handleBack}
          className="w-9 h-9 flex items-center justify-center rounded-full bg-[#1A1B22] border border-[#2A2B36] flex-shrink-0 active:opacity-70 transition-opacity"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path
              d="M11 13L7 9L11 5"
              stroke="white"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      ) : (
        <div className="w-9 h-9 flex-shrink-0" />
      )}

      {/* Step progress bar */}
      <div className="flex-1 flex gap-1.5">
        {Array.from({ length: totalSteps }).map((_, i) => (
          <div
            key={i}
            className="flex-1 h-1.5 rounded-full transition-all duration-300"
            style={{
              background:
                i < step
                  ? "linear-gradient(to right, #6C2BFF, #4A6CFF)"
                  : "#2A2B36",
            }}
          />
        ))}
      </div>

      {/* Close button */}
      {showClose ? (
        <button
          onClick={handleClose}
          className="w-9 h-9 flex items-center justify-center rounded-full bg-[#1A1B22] border border-[#2A2B36] flex-shrink-0 active:opacity-70 transition-opacity"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M12 4L4 12M4 4L12 12"
              stroke="#A1A1AA"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>
      ) : (
        <div className="w-9 h-9 flex-shrink-0" />
      )}
    </div>
  );
}
