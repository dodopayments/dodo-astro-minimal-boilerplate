// @ts-check
import { defineConfig, envField } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  env: {
    // Read at run time, so the keys do not end up in the build output
    schema: {
      DODO_PAYMENTS_API_KEY: envField.string({ context: "server", access: "secret" }),
      DODO_PAYMENTS_WEBHOOK_KEY: envField.string({ context: "server", access: "secret", default: "" }),
      DODO_PAYMENTS_RETURN_URL: envField.string({ context: "server", access: "secret", optional: true }),
      DODO_PAYMENTS_ENVIRONMENT: envField.enum({
        context: "server",
        access: "secret",
        values: ["test_mode", "live_mode"],
        optional: true,
      }),
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});