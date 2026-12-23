"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderTree,
  HelpCircle,
  LogOut,
  MapPin,
  Menu,
  Settings,
  Wrench,
  X,
} from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { InstallAppButton } from "@/components/pwa/InstallAppButton";
import { signOutAdminAction } from "@/features/admin/actions";

const SIDEBAR_STORAGE_KEY = "ws_admin_sidebar_collapsed_v1";
const emptySubscribe = () => () => {};

const ADMIN_LINKS = [
  { href: "/admin/dashboard", label: "لوحة التحكم", icon: BarChart3 },
  { href: "/admin/categories", label: "التصنيفات", icon: FolderTree },
  { href: "/admin/services", label: "الخدمات", icon: Wrench },
  { href: "/admin/areas", label: "المناطق", icon: MapPin },
  { href: "/admin/faq", label: "الأسئلة الشائعة", icon: HelpCircle },
  { href: "/admin/settings", label: "إعدادات المشروع", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [collapsed, setCollapsed] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.localStorage.getItem(SIDEBAR_STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!drawerOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  const toggleCollapsed = () => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const isCollapsed = mounted ? collapsed : false;

  return (
    <>
      {/* Mobile Top Header (< md) */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-surface px-4 md:hidden">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="فتح قائمة الإدارة"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-bg text-text hover:border-accent/60"
          >
            <Menu className="h-5 w-5" />
          </button>
          <Logo size="sm" href="/admin/dashboard" />
        </div>

        <ThemeToggle />
      </header>

      {/* Mobile Drawer (< md) */}
      {drawerOpen ? (
        <div className="md:hidden">
          <div
            aria-hidden="true"
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-[1px]"
          />
          <aside
            aria-label="قائمة الإدارة الجانبية"
            className="fixed inset-y-0 right-0 z-50 flex w-80 max-w-[85vw] flex-col border-l border-border bg-surface shadow-2xl"
          >
            <div className="flex h-16 items-center justify-between border-b border-border px-4">
              <Logo size="sm" href="/admin/dashboard" />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="إغلاق القائمة"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-bg text-text hover:border-accent/60"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="flex-1 space-y-1.5 overflow-y-auto p-4" aria-label="قائمة الإدارة للجوال">
              {ADMIN_LINKS.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch={false}
                    onClick={() => setDrawerOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-primary font-semibold text-accent"
                        : "text-text hover:bg-surface-elevated hover:text-accent"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="space-y-2.5 border-t border-border p-4">
              <InstallAppButton label="تثبيت لوحة التحكم" />
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-bg px-4 py-2.5 text-sm font-semibold text-accent transition-colors hover:border-accent/60"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>الموقع العام</span>
              </a>
              <form action={signOutAdminAction}>
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-bg px-4 py-2.5 text-sm font-semibold text-muted transition-colors hover:border-red-500/60 hover:text-red-400"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  <span>تسجيل الخروج</span>
                </button>
              </form>
            </div>
          </aside>
        </div>
      ) : null}

      {/* Desktop Collapsible Sidebar (md+) */}
      <aside
        className={`hidden shrink-0 flex-col border-l border-border bg-surface transition-all duration-200 md:sticky md:top-0 md:flex md:h-screen ${
          isCollapsed ? "w-20" : "w-64"
        }`}
      >
        <div
          className={`flex h-16 items-center border-b border-border px-3 ${
            isCollapsed ? "justify-center" : "justify-between"
          }`}
        >
          {!isCollapsed ? (
            <Logo size="sm" href="/admin/dashboard" />
          ) : null}
          <button
            type="button"
            onClick={toggleCollapsed}
            aria-label={isCollapsed ? "توسيع القائمة" : "طي القائمة"}
            title={isCollapsed ? "توسيع القائمة" : "طي القائمة"}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border bg-bg text-muted transition-colors hover:border-accent/60 hover:text-text"
          >
            {isCollapsed ? (
              <ChevronLeft className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="قائمة الإدارة">
          {ADMIN_LINKS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                title={isCollapsed ? item.label : undefined}
                aria-current={isActive ? "page" : undefined}
                className={`flex items-center rounded-xl py-2.5 text-sm font-medium transition-colors ${
                  isCollapsed ? "justify-center px-2" : "gap-2.5 px-3"
                } ${
                  isActive
                    ? "bg-primary font-semibold text-accent"
                    : "text-text hover:bg-surface-elevated hover:text-accent"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {!isCollapsed ? <span className="truncate">{item.label}</span> : null}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-border p-3">
          <InstallAppButton label="تثبيت لوحة التحكم" compact={isCollapsed} />
          {!isCollapsed ? (
            <div className="flex items-center justify-between gap-2">
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-border bg-bg px-3 py-2 text-xs font-semibold text-accent transition-colors hover:border-accent/60"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>الموقع العام</span>
              </a>
              <ThemeToggle />
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                title="الموقع العام"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-bg text-accent transition-colors hover:border-accent/60"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <ThemeToggle />
            </div>
          )}

          <form action={signOutAdminAction}>
            <button
              type="submit"
              title={isCollapsed ? "تسجيل الخروج" : undefined}
              className={`flex w-full items-center justify-center rounded-xl border border-border bg-bg py-2 text-xs font-semibold text-muted transition-colors hover:border-red-500/60 hover:text-red-400 ${
                isCollapsed ? "px-2" : "gap-2 px-3"
              }`}
            >
              <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
              {!isCollapsed ? <span>تسجيل الخروج</span> : null}
            </button>
          </form>
        </div>
      </aside>
    </>
  );
}
