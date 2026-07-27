import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // images/ is the static asset root: images/profile/x.png → /profile/x.png
  publicDir: "images",
  server: { port: 4000 },
  vite: { plugins: [tailwindcss()] },
});
