import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // images/ is the static asset root: images/profile/x.png → /profile/x.png
  publicDir: "images",
  server: { port: 4000 },
});
