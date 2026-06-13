import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CareerOS AI — Personal Career Operating System",
    short_name: "CareerOS",
    description: "Track opportunities, optimize resumes, generate learning roadmaps, and land your dream role with AI-powered career intelligence.",
    start_url: "/dashboard",
    display: "standalone",
    background_color: "#0A0A0B",
    theme_color: "#0A0A0B",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "maskable" },
    ],
  };
}
