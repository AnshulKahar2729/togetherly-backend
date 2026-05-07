/// <reference types="node" />
import "dotenv/config";
import { defineConfig } from "drizzle-kit";
import { ENV_KEYS } from "./src/config/env.keys";

const databaseUrl = process.env[ENV_KEYS.DATABASE_URL];

if (!databaseUrl) {
  throw new Error(`${ENV_KEYS.DATABASE_URL} is required for Drizzle config.`);
}

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: databaseUrl
  },
  verbose: true,
  strict: true
});
