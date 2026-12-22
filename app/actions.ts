"use server";
import { cookies } from "next/headers";
import { ICON_COOKIE, toIcon } from "@/lib/icons";

/** Nhớ màu icon trên thiết bị này. Đặt từ máy chủ để Safari giữ được lâu. */
export async function setAppIcon(id: string) {
  (await cookies()).set(ICON_COOKIE, toIcon(id), { path: "/", maxAge: 31536000, sameSite: "lax", secure: process.env.NODE_ENV === "production" });
}
