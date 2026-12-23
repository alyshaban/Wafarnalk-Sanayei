import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  applicationName: "لوحة التحكم",
  manifest: "/admin/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "لوحة التحكم",
    statusBarStyle: "black-translucent",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#064C38",
};

export default function AdminRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
