import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { aiUsageMeta, blogMeta, seriesBlogMeta, typeMeta } from './contents/blog';

const aiUsage = defineCollection({
  loader: file("./contents/ai-usage.json"),
  schema: aiUsageMeta,
});

const type = defineCollection({
  loader: file("./contents/type.json"),
  schema: typeMeta,
});

const blog = defineCollection({
  loader: glob({ base: './contents/articles/daily', pattern: '**/*.{md,mdx}' }),
  schema: blogMeta,
});

const series = defineCollection({
  loader: glob({ base: './contents/articles/s', pattern: '**/*.{md,mdx}' }),
  schema: seriesBlogMeta,
});

export const collections = { aiUsage, blog, series, type };
