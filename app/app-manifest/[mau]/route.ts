import { appIcons, toIcon } from "@/lib/icons";

export const dynamic = "force-static";
export const generateStaticParams = () => Object.keys(appIcons).map((mau) => ({ mau }));
export async function GET(_: Request, { params }: { params: Promise<{ mau: string }> }) {
  const src = `/icons/${toIcon((await params).mau)}`;
  return Response.json({
    name: "Daily Love", short_name: "Daily Love", description: "Góc nhỏ của hai đứa", lang: "vi",
    id: "/", start_url: "/", scope: "/", display: "standalone", background_color: "#f2f2f7", theme_color: "#f2f2f7",
    icons: [
      { src: `${src}-192.png`, sizes: "192x192", type: "image/png" },
      { src: `${src}-512.png`, sizes: "512x512", type: "image/png" },
      { src: `${src}-mask.png`, sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [{ name: "Xem ảnh", url: "/anh" }, { name: "Góc thú tội", url: "/thu-toi" }],
  }, { headers: { "Content-Type": "application/manifest+json" } });
}
