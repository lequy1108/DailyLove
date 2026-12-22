import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { ICON_COOKIE, toIcon } from "@/lib/icons";
import "@fontsource-variable/nunito";
import "./globals.css";
import Shell from "@/components/Shell";

const chosen = async () => toIcon((await cookies()).get(ICON_COOKIE)?.value);
export async function generateMetadata(): Promise<Metadata> {
  const icon = await chosen();
  return { title: "Daily Love", manifest: `/app-manifest/${icon}`, icons: { icon: { url: `/icons/${icon}.svg`, type: "image/svg+xml" }, apple: { url: `/icons/${icon}-180.png`, sizes: "180x180" } }, applicationName: "Daily Love", appleWebApp: { capable: true, title: "Daily Love", statusBarStyle: "default" }, robots: { index: false, follow: false } };
}
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#f2f2f7" };
export default async function Layout({ children }: { children: ReactNode }) {
  return <html lang="vi" suppressHydrationWarning><body suppressHydrationWarning><Shell icon={await chosen()}>{children}</Shell></body></html>;
}
