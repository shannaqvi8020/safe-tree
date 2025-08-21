// vite.config.ts
import path from "path"
import react from "@vitejs/plugin-react-swc"
import { defineConfig } from "vite"
import { componentTagger } from "lovable-tagger"

export default defineConfig(({ mode }) => ({
  base: '/safe-tree/',
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === 'development' && componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}))
