import { fileURLToPath, URL } from "node:url";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

function productionMetadata(): Plugin {
  return {
    name: "portfolio-production-metadata",
    transformIndexHtml(html) {
      const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
      if (!domain) return html;
      const site = new URL(`https://${domain}`);
      return {
        html: html.replace('content="/media/portfolio-preview.webp"', `content="${new URL("/media/portfolio-preview.webp", site)}"`),
        tags: [
          { tag: "meta", attrs: { property: "og:url", content: site.href } },
          { tag: "link", attrs: { rel: "canonical", href: site.href } },
        ],
      };
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), productionMetadata()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
});
