import type { MetadataRoute } from "next";
import { withBasePath } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sarveshwaran Krishnan — Portfolio",
    short_name: "Sarveshwaran",
    description:
      "Software and game developer from Coimbatore building real-time data platforms, AI tools, security systems and interactive experiences.",
    start_url: withBasePath("/"),
    display: "standalone",
    background_color: "#090a0c",
    theme_color: "#090a0c",
    icons: [
      {
        src: withBasePath("/icon.svg"),
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
