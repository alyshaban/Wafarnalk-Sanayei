"use client";

import { useRouter } from "next/navigation";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ reset }: GlobalErrorProps) {
  const router = useRouter();

  return (
    <html lang="ar" dir="rtl" className="dark">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
          backgroundColor: "#071B16",
          color: "#F5F7F5",
          fontFamily: "system-ui, -apple-system, 'Segoe UI', Tahoma, sans-serif",
          textAlign: "center",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "460px",
            borderRadius: "24px",
            border: "1px solid #254238",
            backgroundColor: "#102820",
            padding: "32px 24px",
          }}
        >
          <h1 style={{ fontSize: "24px", fontWeight: 700, margin: 0 }}>
            حدث خطأ في التطبيق
          </h1>
          <p
            style={{
              marginTop: "12px",
              fontSize: "14px",
              lineHeight: 1.7,
              color: "#A9B9B1",
            }}
          >
            واجهنا مشكلة غير متوقعة أثناء عرض الموقع. يرجى إعادة المحاولة أو تحديث الصفحة.
          </p>
          <div
            style={{
              marginTop: "24px",
              display: "flex",
              gap: "12px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <button
              type="button"
              onClick={() => reset()}
              style={{
                cursor: "pointer",
                border: "none",
                borderRadius: "12px",
                backgroundColor: "#E8A838",
                color: "#17231E",
                fontWeight: 700,
                fontSize: "14px",
                padding: "12px 22px",
              }}
            >
              إعادة المحاولة
            </button>
            <button
              type="button"
              onClick={() => router.push("/")}
              style={{
                cursor: "pointer",
                borderRadius: "12px",
                border: "1px solid #254238",
                backgroundColor: "#071B16",
                color: "#F5F7F5",
                fontWeight: 600,
                fontSize: "14px",
                padding: "12px 22px",
              }}
            >
              العودة للرئيسية
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
