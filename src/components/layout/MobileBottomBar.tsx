"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClipboardList, Home, LayoutGrid, Wrench } from "lucide-react";

const BOTTOM_LINKS = [
  { href: "/", label: "الرئيسية", icon: Home },
  { href: "/categories", label: "التصنيفات", icon: LayoutGrid },
  { href: "/request", label: "اطلب صنايعي", icon: Wrench },
  { href: "/my-requests", label: "طلباتي", icon: ClipboardList },
];

export function MobileBottomBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="التنقل السفلي للجوال"
      className="fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom)+0.5rem)] z-40 rounded-2xl border border-[#315344] bg-[#071B16]/95 px-2 pt-2 shadow-[0_10px_35px_rgba(0,0,0,0.28)] backdrop-blur-xl md:hidden"
    >
      <ul className="grid grid-cols-4 items-end gap-1">
        {BOTTOM_LINKS.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl px-1 pb-1 pt-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isActive
                    ? "text-[#F8C858]"
                    : "text-[#A9B9B1] hover:text-white"
                }`}
              >
                {isActive && (
                  <span
                    className="absolute top-0 h-0.5 w-5 rounded-full bg-[#F8C858]"
                    aria-hidden="true"
                  />
                )}
                <Icon
                  className="h-[1.125rem] w-[1.125rem]"
                  aria-hidden="true"
                />
                <span className="text-[10px] font-semibold leading-tight">
                  {item.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div
        className="h-[max(0.25rem,env(safe-area-inset-bottom))]"
        aria-hidden="true"
      />
    </nav>
  );
}
