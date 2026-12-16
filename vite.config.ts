
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Vercel automatically sets this environment variable during deployment.
const isVercel = process.env.VERCEL === "1";

export default defineConfig({
  tanstackStart: {
    // Keep the existing custom server entry.
    server: { entry: "server" },
  },

  // Use Vercel output only when building on Vercel.
  // Preserve the existing Lovable/Cloudflare configuration elsewhere.
  ...(isVercel
    ? {
        nitro: {
          preset: "vercel",
          output: {
            dir: ".vercel/output",
            serverDir: ".vercel/output/functions/__server.func",
            publicDir: ".vercel/output/static",
          },
        },
      }
    : {}),
});
