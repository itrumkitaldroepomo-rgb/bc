// src/env.ts
import dotenv from "dotenv";
dotenv.config(); // wajib paling atas supaya process.env terbaca

export type EnvConfig = {
  APP_NAME: string;
  APP_HOST: string;
  APP_PORT: number;
  NODE_ENV: "development" | "production" | "test";
  DEBUG_LEVEL: "error" | "warn" | "info" | "http" | "verbose" | "debug" | "silly";
  CORS_ORIGIN: string[];
  DATABASE_URL: string;
  JWT_SECRET: string;

  // MinIO
  MINIO_ENDPOINT: string;
  MINIO_PORT: number;
  MINIO_USE_SSL: boolean;
  MINIO_ACCESS_KEY: string;
  MINIO_SECRET_KEY: string;
  MINIO_BUCKET: string;
};

// Helper function untuk membaca env dengan fallback default
function getEnv(): EnvConfig {
  if (!process.env.MINIO_ENDPOINT) {
    throw new Error("MINIO_ENDPOINT is missing in .env");
  }

  return {
    APP_NAME: process.env.APP_NAME || "MyApp",
    APP_HOST: process.env.APP_HOST || "api.rumkitaldroepomo.my.id",
    APP_PORT: Number(process.env.APP_PORT) || 3000,
    NODE_ENV: (process.env.NODE_ENV as any) || "development",
    DEBUG_LEVEL: (process.env.DEBUG_LEVEL as any) || "info",
    CORS_ORIGIN: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(",") : ["*"],
    DATABASE_URL: process.env.DATABASE_URL || "api.rumkitaldroepomo.my.id",
    JWT_SECRET: process.env.JWT_SECRET || "secret",

    MINIO_ENDPOINT: process.env.MINIO_ENDPOINT!,
    MINIO_PORT: Number(process.env.MINIO_PORT) || 9000,
    MINIO_USE_SSL: process.env.MINIO_USE_SSL === "true",
    MINIO_ACCESS_KEY: process.env.MINIO_ACCESS_KEY || "minioadmin",
    MINIO_SECRET_KEY: process.env.MINIO_SECRET_KEY || "minioadmin",
    MINIO_BUCKET: process.env.MINIO_BUCKET || "my-bucket",
  };
}

export const env = getEnv();
