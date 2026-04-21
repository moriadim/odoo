import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VetCloud | نظام الإدارة البيطرية الذكي",
  description: "أقوى نظام إدارة بيطرية مبني على Odoo - ابدأ تجربتك المجانية اليوم",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
