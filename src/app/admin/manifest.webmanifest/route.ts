import { NextResponse } from "next/server";

export function GET() {
  const adminManifest = {
    id: "/admin/dashboard",
    name: "لوحة التحكم | وفرنالك صنايعي",
    short_name: "لوحة التحكم",
    description: "تطبيق إدارة محتوى وإحصائيات منصة وفرنالك صنايعي.",
    start_url: "/admin/dashboard",
    scope: "/admin",
    display: "standalone",
    dir: "rtl",
    lang: "ar",
    orientation: "any",
    background_color: "#071B16",
    theme_color: "#064C38",
    icons: [
      {
        src: "/web-app-manifest-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/web-app-manifest-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/web-app-manifest-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/web-app-manifest-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };

  return NextResponse.json(adminManifest, {
    headers: {
      "Content-Type": "application/manifest+json; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
