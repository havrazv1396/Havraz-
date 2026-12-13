import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "هوراز | دستیار درآمد آنلاین",
  description: "داشبورد فارسی مدیریت و بررسی روزانه درآمد آنلاین",
  applicationName: "هوراز",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "هوراز", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  themeColor: "#0b1220",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="fa" dir="rtl"><body>{children}</body></html>;
}
