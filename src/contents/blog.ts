import { z } from "astro/zod";
import { reference, type CollectionEntry } from "astro:content";

export const temporal = z.string().transform((date, ctx) => {
  try {
    return Temporal.ZonedDateTime.from(date);
  } catch (e) {
    ctx.issues.push({
      code: "invalid_format",
      format: "datetime",
      input: date,
      message: `Temporal.ZonedDateTime did not accept the value '${date}': ${e}.`
    });
    return z.NEVER;
  }
});

export const aiUsage = z.union([
  z.literal("organic"),
  z.literal("researched"),
  z.literal("fully"),
]);
export type AiUsage = z.infer<typeof aiUsage>;

export const aiUsageLabel: Record<AiUsage, string> = {
  organic: "Organic",
  researched: "AI 調査",
  fully: "AI レポート",
};

export const blogMeta = z.object({
  title: z.string().trim().min(1),
  description: z.string().trim(),
  context: z.string().trim().transform((x) => x.length === 0 ? undefined : x).optional(),
  pubDate: temporal,
  updatedDate: temporal.optional(),
  tags: z.array(z.string().trim().regex(/[a-zA-Z0-9-]+/)).optional().default([]),
  type: reference("type"),
  aiUsage: reference("aiUsage"),
});
export type BlogMeta = z.infer<typeof blogMeta>;

export const seriesNames = {
  adv2026: "ひとりおうちインフラアドカレ",
  adv2027: "ひとりおうちインフラアドカレ",
} as const;
export type SeriesIds = keyof typeof seriesNames;

export function published(blogMeta: BlogMeta, asOf: Temporal.ZonedDateTime): boolean {
  const untilPublish = asOf.until(blogMeta.pubDate);
  const published = untilPublish.total("seconds") <= 0;

  if(import.meta.env.DEV) {
    if(!published) {
      console.warn(`[DEV Mode] This article is not published yet, but will be shown: ${blogMeta.title}`);
    }
    return true;
  }

  return published;
}

export const seriesBlogMeta = blogMeta.extend({
  series: z.literal(Object.keys(seriesNames) as Array<SeriesIds>),
  day: z.number().min(1),
});
export type SeriesBlogMeta = z.infer<typeof seriesBlogMeta>;

export function downcastSeriesToBlog(series: CollectionEntry<"series">): CollectionEntry<"blog"> {
  return {
    ...series,
    collection: "blog",
  };
};

export const aiUsageMeta = z.object({
  label: z.string().min(1),
});
export type AiUsageMeta = z.infer<typeof aiUsageMeta>;

export const typeMeta = z.object({
  label: z.string().min(1),
});
export type TypeMeta = z.infer<typeof typeMeta>;

export function downcastToBlog(entry: CollectionEntry<"blog" | "series">): CollectionEntry<"blog"> {
  switch(entry.collection) {
    case "blog":
      return entry;
    case "series":
      return downcastSeriesToBlog(entry);
  }
};

