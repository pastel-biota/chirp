// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";

import { satteri } from "@astrojs/markdown-satteri";
import { satteriEmoji } from "satteri-emoji";

export default defineConfig({
  integrations: [react()],
  markdown: {
    shikiConfig: {
      theme: "catppuccin-mocha", // !!!
    },
    processor: satteri({
      mdastPlugins: [satteriEmoji()],
    }),
  },
});

