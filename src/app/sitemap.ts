import type { MetadataRoute } from "next";
import { ROOMS } from "@/lib/data";

export const dynamic = "force-static";

const BASE = "https://laivasanjose.betasman.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, changeFrequency: "monthly", priority: 1 },
    ...ROOMS.map((r) => ({ url: `${BASE}/rooms/${r.slug}/`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
