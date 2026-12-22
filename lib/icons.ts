/** Các màu icon app. Mỗi màu có 5 tệp trong public/icons: <id>.svg, -180, -192, -512, -mask.png */
export const appIcons = {
  do: "San hô", hong: "Hồng", tim: "Tím", duong: "Xanh dương", la: "Xanh lá", vang: "Vàng", dem: "Đêm", "cau-vong": "Cầu vồng",
} as const;
export type AppIcon = keyof typeof appIcons;
export const ICON_COOKIE = "icon-app";
export const toIcon = (x: string | undefined): AppIcon => (x && Object.hasOwn(appIcons, x) ? (x as AppIcon) : "do");
