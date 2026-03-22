"use client";

import { useRouter } from "next/navigation";

type Tab = "home" | "save" | "pay" | "invest" | "profile";

const C = (active: boolean) => (active ? "#A78BFF" : "#52525B");
const SW = "1.6";
const SLC = "round" as const;
const SLJ = "round" as const;

/* All icons: 24×24 viewBox, strokeWidth 1.6, rounded caps & joins, fill="none" */

const HomeIcon = ({ active }: { active: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path
      d="M3 12L12 4L21 12V21H15V16H9V21H3V12Z"
      stroke={C(active)} strokeWidth={SW} strokeLinecap={SLC} strokeLinejoin={SLJ}
    />
  </svg>
);

const SaveIcon = ({ active }: { active: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    {/* round bag body */}
    <path
      d="M5 15C5 18.87 8.13 22 12 22C15.87 22 19 18.87 19 15C19 11.13 15.87 8 12 8C8.13 8 5 11.13 5 15Z"
      stroke={C(active)} strokeWidth={SW} strokeLinejoin={SLJ}
    />
    {/* tied knot at top */}
    <path
      d="M9.5 8C9.5 8 10 6 12 6C14 6 14.5 8 14.5 8"
      stroke={C(active)} strokeWidth={SW} strokeLinecap={SLC} strokeLinejoin={SLJ}
    />
    {/* knot bow */}
    <path
      d="M10.5 6C10.5 6 10 4.5 11 4C12 3.5 12.5 4.5 12 5C11.5 5.5 12 6.5 13 6C14 5.5 13.5 4 13.5 4"
      stroke={C(active)} strokeWidth={SW} strokeLinecap={SLC} strokeLinejoin={SLJ}
    />
    {/* $ sign */}
    <path d="M12 12V18M10 13.5C10 13.5 10 12.5 12 12.5C14 12.5 14 14 12 14.5C10 15 10 16.5 12 16.5C14 16.5 14 15.5 14 15.5" stroke={C(active)} strokeWidth="1.4" strokeLinecap={SLC} />
  </svg>
);

const PayIcon = ({ active }: { active: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    {/* arrow right */}
    <path d="M4 8H18M15 5L18 8L15 11" stroke={C(active)} strokeWidth={SW} strokeLinecap={SLC} strokeLinejoin={SLJ} />
    {/* arrow left */}
    <path d="M20 16H6M9 13L6 16L9 19" stroke={C(active)} strokeWidth={SW} strokeLinecap={SLC} strokeLinejoin={SLJ} />
  </svg>
);

const InvestIcon = ({ active }: { active: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    {/* trend line */}
    <path
      d="M3 18L8 12L12 15L19 7"
      stroke={C(active)} strokeWidth={SW} strokeLinecap={SLC} strokeLinejoin={SLJ}
    />
    {/* arrow tip */}
    <path d="M15 7H19V11" stroke={C(active)} strokeWidth={SW} strokeLinecap={SLC} strokeLinejoin={SLJ} />
  </svg>
);

const ProfileIcon = ({ active }: { active: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="8" r="4" stroke={C(active)} strokeWidth={SW} />
    <path
      d="M4 21C4 16.58 7.58 13 12 13C16.42 13 20 16.58 20 21"
      stroke={C(active)} strokeWidth={SW} strokeLinecap={SLC}
    />
  </svg>
);

const NAV_ITEMS: { id: Tab; label: string; href: string | null; Icon: React.FC<{ active: boolean }> }[] = [
  { id: "home",    label: "Home",    href: null,         Icon: HomeIcon    },
  { id: "save",    label: "Save",    href: "/home",      Icon: SaveIcon    },
  { id: "pay",     label: "Pay",     href: null,         Icon: PayIcon     },
  { id: "invest",  label: "Invest",  href: null,         Icon: InvestIcon  },
  { id: "profile", label: "Profile", href: null,         Icon: ProfileIcon },
];

interface BottomNavProps {
  active?: Tab;
}

export default function BottomNav({ active = "save" }: BottomNavProps) {
  const router = useRouter();

  return (
    <div
      className="bg-[#0F0F14] flex items-center justify-around px-1 pt-3 pb-7"
      style={{ boxShadow: "0 -1px 0 rgba(102,80,115,0.25)" }}
    >
      {NAV_ITEMS.map(({ id, label, href, Icon }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            onClick={() => href && router.push(href)}
            className="flex flex-col items-center gap-1 px-3 py-1 rounded-xl active:opacity-70 transition-opacity"
          >
            <Icon active={isActive} />
            <span
              className="text-[10px] font-semibold"
              style={{ color: isActive ? "#A78BFF" : "#52525B" }}
            >
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
