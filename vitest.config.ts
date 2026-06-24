import { defineConfig } from "vitest/config"
import path from "path"

process.env.NODE_ENV = "test"
process.env.JWT_SECRET = "test-jwt-secret-that-is-at-least-32-characters-long"
process.env.DATABASE_URL = "postgresql://test:test@localhost:5432/test"
process.env.CORS_ORIGIN = "*"
process.env.LOG_LEVEL = "silent"

export default defineConfig({
  test: {
    globals: true,
    environment: "node",
    setupFiles: ["./tests/setup.ts"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
