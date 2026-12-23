import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { ServiceWorkerRegister } from "@/components/pwa/ServiceWorkerRegister";
import {
  DEFAULT_PROJECT_NAME,
  SITE_DESCRIPTION,
  SITE_URL,
  THEME_COLOR_DARK,
  THEME_COLOR_LIGHT,
} from "@/lib/config/site";
import "@/styles/globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-cairo",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${DEFAULT_PROJECT_NAME} | خدمات الصيانة والإصلاح في السويس`,
    template: `%s | ${DEFAULT_PROJECT_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: DEFAULT_PROJECT_NAME,
  manifest: "/manifest.webmanifest",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/web-app-manifest-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  appleWebApp: {
    capable: true,
    title: DEFAULT_PROJECT_NAME,
    statusBarStyle: "black-translucent",
  },
  openGraph: {
    url: "/",
    siteName: DEFAULT_PROJECT_NAME,
    title: `${DEFAULT_PROJECT_NAME} | خدمات الصيانة والإصلاح في السويس`,
    description:
      "اختر التصنيف والخدمة المطلوبة في السويس، راجع طلبك، وأرسله مباشرة عبر WhatsApp دون تعقيد.",
    locale: "ar_EG",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: `${DEFAULT_PROJECT_NAME} | خدمات الصيانة والإصلاح في السويس`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${DEFAULT_PROJECT_NAME} | خدمات الصيانة والإصلاح في السويس`,
    description:
      "اختر التصنيف والخدمة المطلوبة في السويس، راجع طلبك، وأرسله مباشرة عبر WhatsApp.",
    images: ["/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: THEME_COLOR_DARK,
  width: "device-width",
  initialScale: 1,
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('ws_theme_v1');var r=document.documentElement;var m=document.querySelector('meta[name="theme-color"]');if(t==='light'){r.classList.remove('dark');if(m)m.setAttribute('content','${THEME_COLOR_LIGHT}');}else{r.classList.add('dark');if(m)m.setAttribute('content','${THEME_COLOR_DARK}');}}catch(e){document.documentElement.classList.add('dark');}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      data-scroll-behavior="smooth"
      className={`dark ${cairo.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-bg text-text antialiased selection:bg-accent/25 selection:text-text">
        <ServiceWorkerRegister />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
