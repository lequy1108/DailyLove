import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/nunito";
import "./globals.css";
import Shell from "@/components/Shell";

export const metadata: Metadata = { title: "Góc của hai đứa", robots: { index: false, follow: false } };
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };
export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="vi" suppressHydrationWarning><body suppressHydrationWarning><Shell>{children}</Shell></body></html>;
}
