import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/earn",
    name: "هوراز | دستیار درآمد آنلاین",
    short_name: "هوراز",
    description: "داشبورد فارسی برای بررسی روزانه وضعیت درآمد آنلاین",
    lang: "fa",
    dir: "rtl",
    start_url: "/earn",
    scope: "/",
    display: "standalone",
    display_override: ["standalone", "minimal-ui"],
    background_color: "#0b1220",
    theme_color: "#0b1220",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any maskable" }
    ]
  };
}
