import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Daily Love", short_name: "Daily Love", description: "Góc nhỏ của hai đứa", lang: "vi",
    id: "/", start_url: "/", scope: "/", display: "standalone", background_color: "#f2f2f7", theme_color: "#f2f2f7",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [{ name: "Xem ảnh", url: "/anh" }, { name: "Góc thú tội", url: "/thu-toi" }],
  };
}
