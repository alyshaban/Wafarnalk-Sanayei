import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import {
  HeaderDesktopNav,
  HeaderMobileMenu,
  type HeaderNavLink,
} from "@/components/layout/HeaderNav";

interface HeaderProps {
  projectName: string;
}

const NAV_LINKS: HeaderNavLink[] = [
  { href: "/", label: "الرئيسية" },
  { href: "/categories", label: "التصنيفات والخدمات" },
  { href: "/request", label: "طلب خدمة" },
  { href: "/my-requests", label: "طلباتي السابقة" },
  { href: "/#about", label: "من نحن" },
];

export function Header({ projectName }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo projectName={projectName} size="md" priority />

        <HeaderDesktopNav links={NAV_LINKS} />

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <Link
            href="/request"
            className="hidden rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-[#17231E] transition-colors hover:bg-accent-light sm:inline-flex"
          >
            اطلب صنايعي
          </Link>
          <HeaderMobileMenu links={NAV_LINKS} />
        </div>
      </div>
    </header>
  );
}
