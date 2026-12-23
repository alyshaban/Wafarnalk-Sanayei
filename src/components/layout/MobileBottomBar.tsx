"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClipboardList, Home, LayoutGrid, Wrench } from "lucide-react";

const BOTTOM_LINKS = [
  { href: "/", label: "الرئيسية", icon: Home },
  { href: "/categories", label: "التصنيفات", icon: LayoutGrid },
  { href: "/request", label: "طلب خدمة", icon: Wrench },
  { href: "/my-requests", label: "طلباتي", icon: ClipboardList },
];

export function MobileBottomBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="التنقل السفلي للجوال"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 backdrop-blur-md md:hidden"
    >
      <ul className="grid grid-cols-4">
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
                className={`flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] transition-colors ${
                  isActive
                    ? "font-bold text-accent"
                    : "font-medium text-muted hover:text-text"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
