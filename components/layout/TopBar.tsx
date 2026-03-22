"use client";

import { useRouter } from "next/navigation";
import { setNavDirection } from "@/lib/navDirection";

interface TopBarProps {
  title?: string;
  onBack?: () => void;
  backHref?: string;
  onClose?: () => void;
  closeHref?: string;
  showBack?: boolean;
  showClose?: boolean;
  centered?: boolean;
  subtitle?: string;
}

export default function TopBar({
  title,
  onBack,
  backHref,
  onClose,
  closeHref,
  showBack = true,
  showClose = false,
  centered = false,
  subtitle,
}: TopBarProps) {
  const router = useRouter();

  const handleBack = () => {
    setNavDirection("back");
    if (onBack) {
      onBack();
    } else if (backHref) {
      router.push(backHref);
    } else {
      router.back();
    }
  };

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else if (closeHref) {
      router.push(closeHref);
    } else {
      router.push("/home");
    }
  };

  return (
    <div className="flex items-center justify-between px-5 py-4">
      {/* Left: Back button */}
      {showBack ? (
        <button
          onClick={handleBack}
          className="w-9 h-9 flex items-center justify-center rounded-full bg-[#1A1B22] border border-[#2A2B36] active:opacity-70 transition-opacity"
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
        <div className="w-9 h-9" />
      )}

      {/* Center: Title */}
      {title && (
        <div className={`flex flex-col items-center ${centered ? "flex-1 mx-2" : ""}`}>
          <span className="text-[15px] font-semibold text-white tracking-tight">{title}</span>
          {subtitle && (
            <span className="text-[11px] text-[#A1A1AA] mt-0.5">{subtitle}</span>
          )}
        </div>
      )}
      {!title && <div className="flex-1" />}

      {/* Right: Close button */}
      {showClose ? (
        <button
          onClick={handleClose}
          className="w-9 h-9 flex items-center justify-center rounded-full bg-[#1A1B22] border border-[#2A2B36] active:opacity-70 transition-opacity"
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
        <div className="w-9 h-9" />
      )}
    </div>
  );
}
