import Link from "next/link";
import { PhoneCall, MapPin } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { InstallAppButton } from "@/components/pwa/InstallAppButton";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { sanitizeWhatsAppNumber } from "@/lib/whatsapp/message-builder";
import type { SocialLinks } from "@/types/database";

interface FooterProps {
  projectName: string;
  whatsappNumber: string;
  socialLinks?: SocialLinks;
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5H17V4.9c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5V11H7.1v3H10v8h3.5Z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.86.12V9.4a6.33 6.33 0 0 0-.86-.06A6.34 6.34 0 0 0 3.14 15.7a6.34 6.34 0 0 0 10.82 4.48 6.29 6.29 0 0 0 1.86-4.48V8.74a8.28 8.28 0 0 0 4.84 1.55V6.84c-.36 0-.72-.05-1.07-.15Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M12 2.2c3.2 0 3.6 0 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.26.07 1.64.07 4.85s0 3.59-.07 4.85c-.05 1.17-.25 1.8-.41 2.23a3.7 3.7 0 0 1-.9 1.38 3.7 3.7 0 0 1-1.38.9c-.42.16-1.06.36-2.23.41-1.26.06-1.64.07-4.85.07s-3.59 0-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.2 15.59 2.2 15.21 2.2 12s0-3.59.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.41 2.2 8.79 2.2 12 2.2Zm0 1.8c-3.15 0-3.52 0-4.76.07-.98.04-1.5.2-1.86.34-.47.18-.8.4-1.15.75-.35.35-.57.68-.75 1.15-.14.36-.3.88-.34 1.86C3.07 9.4 3.07 9.77 3.07 12.92V12c0 3.15 0 3.52.07 4.76.04.98.2 1.5.34 1.86.18.47.4.8.75 1.15.35.35.68.57 1.15.75.36.14.88.3 1.86.34 1.24.06 1.61.07 4.76.07s3.52 0 4.76-.07c.98-.04 1.5-.2 1.86-.34.47-.18.8-.4 1.15-.75.35-.35.57-.68.75-1.15.14-.36.3-.88.34-1.86.06-1.24.07-1.61.07-4.76s0-3.52-.07-4.76c-.04-.98-.2-1.5-.34-1.86a3.1 3.1 0 0 0-.75-1.15 3.1 3.1 0 0 0-1.15-.75c-.36-.14-.88-.3-1.86-.34-1.24-.06-1.61-.07-4.76-.07Zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8Zm0 8.1a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Zm6.25-8.3a1.15 1.15 0 1 1-2.3 0 1.15 1.15 0 0 1 2.3 0Z" />
    </svg>
  );
}

export function Footer({ projectName, whatsappNumber, socialLinks }: FooterProps) {
  const year = new Date().getFullYear();
  const whatsappDigits = sanitizeWhatsAppNumber(whatsappNumber);

  const activeSocials = [
    {
      key: "facebook",
      label: "فيسبوك",
      href: socialLinks?.facebook?.trim() ?? "",
      icon: <FacebookIcon />,
    },
    {
      key: "tiktok",
      label: "تيك توك",
      href: socialLinks?.tiktok?.trim() ?? "",
      icon: <TikTokIcon />,
    },
    {
      key: "instagram",
      label: "إنستجرام",
      href: socialLinks?.instagram?.trim() ?? "",
      icon: <InstagramIcon />,
    },
  ].filter((item) => item.href.startsWith("http://") || item.href.startsWith("https://"));

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 pt-4 pb-6 sm:px-6 sm:pt-5 sm:pb-8 md:grid-cols-3 md:gap-8">
        <div className="space-y-3">
          <Logo projectName={projectName} size="md" />
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            منصة محلية في محافظة السويس لطلب خدمات الصيانة والإصلاح المنزلي بسهولة ومباشرة عبر WhatsApp.
          </p>
          <div className="max-w-50 pt-1">
            <InstallAppButton label="تثبيت التطبيق" />
          </div>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-semibold text-text">روابط سريعة</h2>
          <ul className="space-y-2 text-sm text-muted">
            <li>
              <Link href="/" className="transition-colors hover:text-accent">
                الرئيسية
              </Link>
            </li>
            <li>
              <Link href="/categories" className="transition-colors hover:text-accent">
                الحرف والخدمات
              </Link>
            </li>
            <li>
              <Link href="/request" className="transition-colors hover:text-accent">
                تقديم طلب خدمة
              </Link>
            </li>
            <li>
              <Link href="/my-requests" className="transition-colors hover:text-accent">
                طلباتي السابقة
              </Link>
            </li>
            <li>
              <Link href="/#about" className="transition-colors hover:text-accent">
                من نحن
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3 text-sm text-muted">
          <h2 className="text-sm font-semibold text-text">التواصل والنطاق</h2>
          <p className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
            <span>محافظة السويس – جمهورية مصر العربية</span>
          </p>
          {whatsappNumber ? (
            <div className="space-y-2.5">
              <a href={`tel:${whatsappDigits}`}  className="flex items-center gap-2">
                <PhoneCall className="h-4 w-4 text-accent" aria-hidden="true" />
                <span dir="ltr">{whatsappNumber}</span>
              </a>
              {whatsappDigits ? (
                <a
                  href={`https://wa.me/${whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2 text-xs font-bold text-[#071B16] transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>تواصل عبر WhatsApp</span>
                </a>
              ) : null}
            </div>
          ) : null}

          {activeSocials.length > 0 ? (
            <div className="pt-2">
              <p className="mb-2 text-xs font-semibold text-text">تابعنا على</p>
              <div className="flex flex-wrap items-center gap-2">
                {activeSocials.map((item) => (
                  <a
                    key={item.key}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    title={item.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-bg text-text transition-colors hover:border-accent hover:text-accent"
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div className="border-t border-border py-4 text-center text-xs text-muted">
        © {year} {projectName}. جميع الحقوق محفوظة.
        <p className="mt-1.5">
          تم تطويره بواسطة{" "}
          <a
            href="https://www.shabanaly.site"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-text transition-colors hover:text-accent"
          >
            Shaban Aly
          </a>
        </p>
      </div>
    </footer>
  );
}
