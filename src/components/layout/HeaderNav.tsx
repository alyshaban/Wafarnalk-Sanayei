"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { InstallAppButton } from "@/components/pwa/InstallAppButton";

export interface HeaderNavLink {
  href: string;
  label: string;
}

function isLinkActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function HeaderDesktopNav({ links }: { links: HeaderNavLink[] }) {
  const pathname = usePathname();

  return (
    <nav className="hidden items-center gap-6 md:flex" aria-label="التنقل الرئيسي">
      {links.map((link) => {
        const active = isLinkActive(pathname, link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={`text-sm transition-colors ${
              active
                ? "font-bold text-accent"
                : "font-medium text-muted hover:text-text"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function HeaderMobileMenu({ links }: { links: HeaderNavLink[] }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setMobileOpen((prev) => !prev)}
        aria-label={mobileOpen ? "إغلاق القائمة" : "فتح القائمة"}
        aria-expanded={mobileOpen}
        aria-controls="mobile-header-nav"
        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-text md:hidden"
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {mobileOpen && typeof document !== "undefined"
        ? createPortal(
            <div className="md:hidden">
              <div
                aria-hidden="true"
                onClick={() => setMobileOpen(false)}
                className="fixed inset-0 top-16 z-40 bg-black/50 backdrop-blur-[1px]"
              />
              <nav
                id="mobile-header-nav"
                aria-label="قائمة الجوال"
                className="fixed inset-x-4 top-20 z-50 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-2xl border border-border bg-surface p-3 shadow-xl"
              >
                <ul className="flex flex-col gap-1.5">
                  {links.map((link) => {
                    const active = isLinkActive(pathname, link.href);
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={() => setMobileOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={`block rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                            active
                              ? "bg-surface-elevated font-bold text-accent"
                              : "font-medium text-text hover:bg-surface-elevated hover:text-accent"
                          }`}
                        >
                          {link.label}
                        </Link>
                      </li>
                    );
                  })}
                  <li className="mt-1 space-y-2 border-t border-border pt-2">
                    <InstallAppButton label="تثبيت التطبيق" className="py-2.5 text-sm" />
                    <Link
                      href="/request"
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl bg-accent px-4 py-2.5 text-center text-sm font-bold text-[#17231E] transition-colors hover:bg-accent-light"
                    >
                      اطلب صنايعي الآن
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
