import type { MetadataRoute } from "next";

const routes = [
  { path: "", priority: 1 },
  { path: "/ai-market-analysis", priority: 0.9 },
  { path: "/trading-signals", priority: 0.9 },
  { path: "/risk-management", priority: 0.9 },
  { path: "/demo-account", priority: 0.9 },
  { path: "/markets", priority: 0.9 },
  { path: "/contact", priority: 0.7 },
  { path: "/terms-and-conditions", priority: 0.5 },
  { path: "/privacy-policy", priority: 0.5 },
  { path: "/risk-disclosure", priority: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: `https://immediateconnect.biz${r.path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: r.priority,
  }));
}
