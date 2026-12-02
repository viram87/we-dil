import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: siteConfig.basePath ? `${siteConfig.basePath}/` : "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#08245B",
    icons: [
      {
        src: siteConfig.logos.transparent,
        sizes: "any",
        type: "image/png",
      },
    ],
  };
}
