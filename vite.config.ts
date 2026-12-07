/// <reference types="vitest/config" />
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { configDefaults } from "vitest/config";
import tsconfigPaths from "vite-tsconfig-paths";

const githubPages = process.env.GITHUB_PAGES === "true";

export default defineConfig({
  base: githubPages ? "/Savoir-website/" : "/",
  plugins: [tailwindcss(), reactRouter(), tsconfigPaths()],
  // Savoir_MCP is a separate Node project with its own test runner.
  test: { exclude: [...configDefaults.exclude, "Savoir_MCP/**"] },
});
