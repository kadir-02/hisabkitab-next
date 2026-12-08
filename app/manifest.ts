import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Hisab Kitab",
    short_name: "HisabKitab",
    description: "Tiffin attendance & billing",
    start_url: "/",
    display: "standalone",
    background_color: "#fffbeb",
    theme_color: "#991b1b",
    icons: [
      { src: "/icon.png", sizes: "192x192", type: "image/png" },
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
