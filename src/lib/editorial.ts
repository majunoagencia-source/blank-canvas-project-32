import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { images } from "@/content/images";
import { getArticle } from "@/content/articles";
import type { Article } from "@/content/types";

export const blockSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("p"), text: z.string().min(1).max(10000) }),
  z.object({ type: z.literal("h2"), text: z.string().min(1).max(240) }),
  z.object({ type: z.literal("quote"), text: z.string().min(1).max(2000) }),
]);
export const articleInputSchema = z
  .object({
    slug: z
      .string()
      .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)
      .max(160),
    title: z.string().min(3).max(240),
    dek: z.string().max(1000),
    section: z.enum(["historia", "tecnicas", "ciencia", "conversas-a-mesa", "colunas"]),
    kicker: z.string().max(100),
    author_name: z.string().min(1).max(120),
    status: z.enum(["draft", "review", "approved", "published", "changes_requested"]),
    access_level: z.enum(["public", "premium"]),
    body: z.array(blockSchema).min(1).max(200),
    tags: z.array(z.string().max(60)).max(20),
    cover_key: z.enum(["capa", "feijao", "ingredientes", "paoDeQueijo", "faca", "mesa"]),
    reading_minutes: z.number().int().min(1).max(180),
    seo_title: z.string().max(240),
    seo_description: z.string().max(500),
    editorial_note: z.string().max(2000),
    published_at: z.iso.datetime({ offset: true }).nullable(),
  })
  .refine((a) => a.status !== "published" || a.published_at !== null, {
    message: "Defina a data da publicação.",
  });
export type ArticleInput = z.infer<typeof articleInputSchema>;
export const articleRowSchema = articleInputSchema.safeExtend({
  id: z.uuid(),
  author_id: z.uuid(),
  created_at: z.string(),
  updated_at: z.string(),
});
export type ArticleRow = z.infer<typeof articleRowSchema>;

export function publicEditorialClient() {
  return createClient(
    "https://ftrooxptrpdrqkrbzels.supabase.co",
    "sb_publishable_Wqj2MVBODCHByod9F7cvUA_3ACiLFKL",
    {
      auth: {
        storageKey: "base-public-editorial",
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
      global: {
        fetch: (input, init) => fetch(input, { ...init, signal: AbortSignal.timeout(7000) }),
      },
    },
  );
}
export function asArticle(row: ArticleRow): Article {
  return {
    slug: row.slug,
    title: row.title,
    dek: row.dek,
    section: row.section,
    kicker: row.kicker,
    author: row.author_name,
    readingMinutes: row.reading_minutes,
    publishedLabel: "Publicação editorial",
    image: images[row.cover_key],
    tags: row.tags,
    body: row.body,
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
  };
}
export async function publishedArticles() {
  try {
    const client = publicEditorialClient();
    const { data, error } = await client
      .from("articles")
      .select("*")
      .eq("status", "published")
      .eq("access_level", "public")
      .lte("published_at", new Date().toISOString())
      .order("published_at", { ascending: false })
      .limit(100);
    if (error) throw error;
    const rows = z.array(articleRowSchema).parse(data);
    const slots = await client
      .from("homepage_slots")
      .select("article_id,position")
      .eq("active", true)
      .order("position");
    const order = z
      .array(z.object({ article_id: z.string(), position: z.number() }))
      .parse(slots.data ?? []);
    if (slots.error) throw slots.error;
    return {
      articles: rows.map(asArticle),
      featured: order.flatMap((s) => rows.filter((r) => r.id === s.article_id).map(asArticle)),
      unavailable: false,
    };
  } catch {
    return { articles: [] as Article[], featured: [] as Article[], unavailable: true };
  }
}
export async function resolveArticle(slug: string) {
  // Existing demonstration articles stay available even when the external service fails.
  try {
    const { data, error } = await publicEditorialClient()
      .from("articles")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .eq("access_level", "public")
      .lte("published_at", new Date().toISOString())
      .maybeSingle();
    if (error) throw error;
    if (data) return asArticle(articleRowSchema.parse(data));
  } catch {
    const demo = getArticle(slug);
    if (demo) return demo;
    throw new Error("O conteúdo editorial está temporariamente indisponível.");
  }
  return getArticle(slug);
}
