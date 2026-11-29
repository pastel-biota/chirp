// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";

import { satteri } from "@astrojs/markdown-satteri";
import { satteriEmoji } from "satteri-emoji";

import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  site: process.env.DEPLOYED_ORIGIN,
  integrations: [react()],
  markdown: {
    shikiConfig: {
      theme: "catppuccin-mocha", // !!!
    },
    processor: satteri({
      mdastPlugins: [satteriEmoji()],
    }),
  },
  adapter: cloudflare(),
});
