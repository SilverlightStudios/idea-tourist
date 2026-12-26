import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  // Not `env("DATABASE_URL")`: that throws when the variable is missing, and
  // `prisma generate` runs after every install, before a .env file exists.
  datasource: { url: process.env.DATABASE_URL },
});
