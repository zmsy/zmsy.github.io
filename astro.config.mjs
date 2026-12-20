import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import preact from "@astrojs/preact";
import purge from "astro-purgecss";

// https://astro.build/config
export default defineConfig({
  site: "https://zmsy.co",
  output: "static",
  scopedStyleStrategy: "where",
  integrations: [mdx(), sitemap(), preact(), purge()],
  server: {
    // nostalgic for my hugo days i guess
    port: 1314,
  },
  ssr: {
    noExternal: ["bulma"],
  },
  markdown: {
    syntaxHighlight: "prism",
  },
});
