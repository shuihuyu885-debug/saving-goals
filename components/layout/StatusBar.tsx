"use client";

export default function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 pt-4 pb-1">
      <span className="text-[15px] font-semibold text-white tracking-tight">9:41</span>
      <div className="flex items-center gap-1.5">
        {/* Signal bars */}
        <div className="flex items-end gap-[2px] h-3">
          <div className="w-[3px] h-[4px] bg-white rounded-sm" />
          <div className="w-[3px] h-[6px] bg-white rounded-sm" />
          <div className="w-[3px] h-[8px] bg-white rounded-sm" />
          <div className="w-[3px] h-[10px] bg-white rounded-sm" />
        </div>
        {/* WiFi */}
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
          <path
            d="M8 9.5C8.83 9.5 9.5 10.17 9.5 11S8.83 12.5 8 12.5 6.5 11.83 6.5 11 7.17 9.5 8 9.5Z"
            fill="white"
          />
          <path
            d="M8 6C9.93 6 11.68 6.78 12.95 8.05L14.07 6.93C12.51 5.37 10.36 4.5 8 4.5C5.64 4.5 3.49 5.37 1.93 6.93L3.05 8.05C4.32 6.78 6.07 6 8 6Z"
            fill="white"
          />
          <path
            d="M8 2.5C11.04 2.5 13.78 3.72 15.77 5.73L16.88 4.62C14.6 2.33 11.46 1 8 1C4.54 1 1.4 2.33-0.88 4.62L0.23 5.73C2.22 3.72 4.96 2.5 8 2.5Z"
            fill="white"
            opacity="0.6"
          />
        </svg>
        {/* Battery */}
        <div className="flex items-center gap-[1px]">
          <div
            className="w-[22px] h-[11px] rounded-[2px] border border-white/70 relative flex items-center px-[1.5px]"
          >
            <div className="w-[14px] h-[7px] bg-white rounded-[1px]" />
          </div>
          <div className="w-[1px] h-[5px] bg-white/50 rounded-r-sm" />
        </div>
      </div>
    </div>
  );
}
