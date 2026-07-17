"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/friends", label: "친구", icon: PersonIcon },
  { href: "/", label: "채팅", icon: ChatIcon },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="flex h-[56px] shrink-0 items-stretch border-t border-black/5 bg-white">
      {tabs.map(({ href, label, icon: Icon }) => {
        const active =
          href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className="flex flex-1 flex-col items-center justify-center gap-0.5"
            style={{ color: active ? "#000" : "#b8b8b8" }}
          >
            <Icon />
            <span className="text-[11px]">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function PersonIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6v1H4v-1z" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 3C6.7 3 2.5 6.3 2.5 10.4c0 2.5 1.6 4.7 4 6-.2.8-.7 2.2-1.4 3.3-.2.3.1.7.5.6 1.9-.5 3.4-1.4 4.2-2 .8.1 1.5.2 2.2.2 5.3 0 9.5-3.3 9.5-7.4S17.3 3 12 3z" />
    </svg>
  );
}
