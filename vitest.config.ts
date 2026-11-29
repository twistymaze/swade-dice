import { createRequire } from "node:module";
import { dirname } from "node:path";
import { defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config.ts";

// The Node physics tests must run the same Rapier build as the app, which gets it through
// @react-three/rapier. Resolve that copy instead of declaring a separate version.
const requireFromR3fRapier = createRequire(createRequire(import.meta.url).resolve("@react-three/rapier"));
const appRapierDir = dirname(requireFromR3fRapier.resolve("@dimforge/rapier3d-compat"));

export default mergeConfig(
  viteConfig,
  defineConfig({
    resolve: {
      alias: [{ find: /^@dimforge\/rapier3d-compat$/, replacement: appRapierDir }],
    },
    test: {
      environment: "jsdom",
      setupFiles: ["./src/test/setup.ts"],
      include: ["src/**/*.test.{ts,tsx}"],
    },
  })
);
