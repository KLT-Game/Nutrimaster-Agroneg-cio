// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  // Deploy estático (SPA) na Vercel: este projeto não usa createServerFn,
  // loaders de servidor nem nenhum recurso real de SSR — então desligamos o
  // Nitro e ativamos o modo SPA do TanStack Start, que pré-renderiza um
  // shell estático (/_shell.html) e deixa o client-side router cuidar do
  // resto. O vercel.json na raiz faz o rewrite de qualquer rota pro shell.
  nitro: false,
  tanstackStart: {
    server: { entry: "server" },
    spa: { enabled: true },
  },
});
