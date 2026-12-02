// The Lovable wrapper supplies the shared TanStack, React, Tailwind, and preview tooling.
// Pin external production deployments to Vercel while leaving Lovable's own preview target intact.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  nitro: { preset: "vercel" },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // Nitro uses this entry for the Vercel server function.
    server: { entry: "server" },
  },
});
