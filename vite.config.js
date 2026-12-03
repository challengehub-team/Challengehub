import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // The site is served from the domain root (https://challengehub.com.ng),
  // so absolute asset URLs keep favicons, manifests and JS/CSS valid on
  // every route. Relative "./" URLs broke /favicon.ico and /assets on
  // nested pages when Vercel rewrote those paths to index.html.
  base: "/",
});
