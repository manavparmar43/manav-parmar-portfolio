import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Manav Parmar | Software Developer",
    short_name: "Manav Parmar",
    description:
      "Software Developer with 4+ years of experience in Backend, Full-Stack Engineering, and AI Product Development.",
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
