import process from "node:process";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const isVercel = !!process.env.VERCEL;

export default defineConfig({
  vite: {
    resolve: {
      tsconfigPaths: true,
    },
  },

  ...(isVercel
    ? {
        nitro: {
          preset: "vercel",
        },
      }
    : {}),

  tanstackStart: {
    server: { entry: "server" },
  },
});