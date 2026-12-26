import { PrismaLibSql } from "@prisma/adapter-libsql";

import { env } from "ideas/env.mjs";
import { PrismaClient } from "ideas/generated/prisma/client";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    // Prisma 6 and earlier stored SQLite dates as milliseconds. Keep that format so
    // old and new rows compare and sort correctly.
    adapter: new PrismaLibSql(
      { url: env.DATABASE_URL },
      { timestampFormat: "unixepoch-ms" },
    ),
    log:
      env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  });

if (env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
