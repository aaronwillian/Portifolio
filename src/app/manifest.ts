import type { MetadataRoute } from "next";
import { personalInfo } from "@/data/personal";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${personalInfo.pt.name} — Portfólio`,
    short_name: personalInfo.pt.name.split(" ")[0],
    description: personalInfo.pt.bio,
    start_url: "/",
    display: "standalone",
    background_color: "#f4f0e8",
    theme_color: "#1c1915",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
