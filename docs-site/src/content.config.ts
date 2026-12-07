import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { docsLoader } from "@astrojs/starlight/loaders";
import { docsSchema } from "@astrojs/starlight/schema";

// Case pages carry their facts in one "fp" object written by scripts/sync-cases.mjs.
export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({ extend: z.object({ fp: z.record(z.string(), z.any()).optional() }) }),
  }),
};

