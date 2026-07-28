import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";

const BASE = "https://3touch-tribe.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    "", "/academia", "/comunidad", "/podcast", "/eventos", "/precios",
    "/privacidad", "/terminos", "/cookies",
  ].map((p) => ({ url: `${BASE}${p}`, lastModified: new Date() }));

  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
    const [{ data: courses }, { data: items }] = await Promise.all([
      supabase.from("courses").select("slug, updated_at").eq("is_published", true),
      supabase.from("content_items").select("slug, updated_at, type").eq("is_published", true),
    ]);
    const courseUrls: MetadataRoute.Sitemap = (courses ?? []).map((c) => ({
      url: `${BASE}/academia/${c.slug}`,
      lastModified: c.updated_at ? new Date(c.updated_at) : new Date(),
    }));
    const podcastUrls: MetadataRoute.Sitemap = (items ?? [])
      .filter((i) => i.type === "podcast")
      .map((i) => ({
        url: `${BASE}/podcast/${i.slug}`,
        lastModified: i.updated_at ? new Date(i.updated_at) : new Date(),
      }));
    return [...staticRoutes, ...courseUrls, ...podcastUrls];
  } catch {
    return staticRoutes;
  }
}
