"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Download, Share, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

interface InstallAppButtonProps {
  label?: string;
  compact?: boolean;
  className?: string;
}

// Shared module-level store so conditionally mounted instances (e.g. mobile menu)
// still receive the captured `beforeinstallprompt` event.
let capturedPrompt: BeforeInstallPromptEvent | null = null;
let appInstalled = false;
let isIosDevice = false;
let listenersInitialized = false;
const storeListeners = new Set<() => void>();

function notifyListeners() {
  for (const listener of storeListeners) listener();
}

function readStandalone(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone ===
      true
  );
}

function initInstallListeners() {
  if (listenersInitialized || typeof window === "undefined") return;
  listenersInitialized = true;

  appInstalled = readStandalone();
  isIosDevice = /iphone|ipad|ipod/i.test(window.navigator.userAgent);

  window.addEventListener("beforeinstallprompt", (e: Event) => {
    e.preventDefault();
    capturedPrompt = e as BeforeInstallPromptEvent;
    notifyListeners();
  });

  window.addEventListener("appinstalled", () => {
    capturedPrompt = null;
    appInstalled = true;
    notifyListeners();
  });

  const mediaQuery = window.matchMedia("(display-mode: standalone)");
  const onDisplayModeChange = (e: MediaQueryListEvent) => {
    appInstalled = e.matches;
    notifyListeners();
  };
  mediaQuery.addEventListener("change", onDisplayModeChange);
}

function subscribeInstallStore(listener: () => void) {
  initInstallListeners();
  storeListeners.add(listener);
  return () => {
    storeListeners.delete(listener);
  };
}

function getPromptSnapshot(): BeforeInstallPromptEvent | null {
  return capturedPrompt;
}

function getInstalledSnapshot(): boolean {
  return appInstalled;
}

export function InstallAppButton({
  label = "تثبيت التطبيق",
  compact = false,
  className = "",
}: InstallAppButtonProps) {
  const deferredPrompt = useSyncExternalStore(
    subscribeInstallStore,
    getPromptSnapshot,
    () => null
  );
  const isInstalled = useSyncExternalStore(
    subscribeInstallStore,
    getInstalledSnapshot,
    () => false
  );
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    if (!showHint) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowHint(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showHint]);

  if (isInstalled) return null;

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") {
        capturedPrompt = null;
        notifyListeners();
      }
      return;
    }

    setShowHint(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => void handleInstallClick()}
        title={compact ? label : undefined}
        aria-label={label}
        className={`flex items-center justify-center rounded-xl border border-primary/35 bg-primary/10 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary/15 dark:border-accent/40 dark:bg-primary/25 dark:text-accent dark:hover:bg-primary/40 ${
          compact ? "w-full px-2" : "w-full gap-2 px-3"
        } ${className}`}
      >
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        {!compact ? <span>{label}</span> : null}
      </button>

      {showHint ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="طريقة تثبيت التطبيق"
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
        >
          <div
            aria-hidden="true"
            onClick={() => setShowHint(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-[1px]"
          />
          <div className="relative z-10 w-full max-w-sm rounded-2xl border border-border bg-surface p-5 shadow-2xl">
            <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
              <h2 className="text-base font-bold text-text">{label}</h2>
              <button
                type="button"
                onClick={() => setShowHint(false)}
                aria-label="إغلاق"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-bg text-muted hover:text-text"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
              {isIosDevice ? (
                <p className="flex items-start gap-2">
                  <Share
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>
                    في متصفح Safari اضغط على زر <strong className="text-text">المشاركة</strong> ثم اختر{" "}
                    <strong className="text-text">إضافة إلى الشاشة الرئيسية</strong>.
                  </span>
                </p>
              ) : (
                <p>
                  افتح قائمة المتصفح (الثلاث نقاط) واختر{" "}
                  <strong className="text-text">تثبيت التطبيق</strong> أو{" "}
                  <strong className="text-text">إضافة إلى الشاشة الرئيسية</strong>.
                  <br />
                  <span className="mt-1.5 block text-xs text-muted/80">
                    ملاحظة: نافذة التثبيت التلقائي تعمل على رابط HTTPS (بعد النشر) أو localhost.
                  </span>
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowHint(false)}
              className="mt-5 w-full rounded-xl bg-accent py-2 text-sm font-bold text-[#17231E] hover:bg-accent-light"
            >
              حسناً
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
