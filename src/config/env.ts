import dotenv from "dotenv";
import { ENV_KEYS } from "./env.keys";

dotenv.config();

type NodeEnv = "development" | "test" | "production";

interface AppEnv {
  NODE_ENV: NodeEnv;
  PORT: number;
  DATABASE_URL: string;
  AWS_REGION: string;
  AWS_ACCESS_KEY_ID: string;
  AWS_SECRET_ACCESS_KEY: string;
  S3_BUCKET_NAME: string;
  S3_PRESIGNED_URL_TTL_SECONDS: number;
}

type RequiredEnvKey =
  | typeof ENV_KEYS.DATABASE_URL
  | typeof ENV_KEYS.AWS_REGION
  | typeof ENV_KEYS.AWS_ACCESS_KEY_ID
  | typeof ENV_KEYS.AWS_SECRET_ACCESS_KEY
  | typeof ENV_KEYS.S3_BUCKET_NAME;

const getRequiredEnv = (key: RequiredEnvKey): string => {
  const value = process.env[key];

  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }

  return value;
};

const getNodeEnv = (): NodeEnv => {
  const value = process.env[ENV_KEYS.NODE_ENV];

  if (value === "production" || value === "test" || value === "development") {
    return value;
  }

  return "development";
};

const getPort = (): number => {
  const rawPort = process.env[ENV_KEYS.PORT];

  if (!rawPort) {
    return 4000;
  }

  const parsedPort = Number.parseInt(rawPort, 10);

  if (Number.isNaN(parsedPort) || parsedPort <= 0) {
    throw new Error("PORT must be a positive integer.");
  }

  return parsedPort;
};

const getPresignedUrlTtl = (): number => {
  const rawValue = process.env[ENV_KEYS.S3_PRESIGNED_URL_TTL_SECONDS];

  if (!rawValue) {
    return 900;
  }

  const parsedValue = Number.parseInt(rawValue, 10);

  if (Number.isNaN(parsedValue) || parsedValue <= 0) {
    throw new Error("S3_PRESIGNED_URL_TTL_SECONDS must be a positive integer.");
  }

  return parsedValue;
};

export const env: AppEnv = {
  NODE_ENV: getNodeEnv(),
  PORT: getPort(),
  DATABASE_URL: getRequiredEnv(ENV_KEYS.DATABASE_URL),
  AWS_REGION: getRequiredEnv(ENV_KEYS.AWS_REGION),
  AWS_ACCESS_KEY_ID: getRequiredEnv(ENV_KEYS.AWS_ACCESS_KEY_ID),
  AWS_SECRET_ACCESS_KEY: getRequiredEnv(ENV_KEYS.AWS_SECRET_ACCESS_KEY),
  S3_BUCKET_NAME: getRequiredEnv(ENV_KEYS.S3_BUCKET_NAME),
  S3_PRESIGNED_URL_TTL_SECONDS: getPresignedUrlTtl()
};
