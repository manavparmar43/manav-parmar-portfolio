import type { MetadataRoute } from "next";
import { PERSON_INFO } from "@/lib/portfolio-data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PERSON_INFO.name} | ${PERSON_INFO.jobTitle}`,
    short_name: PERSON_INFO.name,
    description: PERSON_INFO.shortBio,
    start_url: "/",
    display: "standalone",
    background_color: "#020617",
    theme_color: "#06b6d4",
    icons: [
      {
        src: "/icon",
        sizes: "32x32",
        type: "image/png",
      },
    ],
  };
}
