import { GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { randomUUID } from "node:crypto";
import { env } from "../../config/env";

type MediaKind = "image" | "video";

interface CreateUploadUrlInput {
  contentType: string;
  kind: MediaKind;
  extension: string;
}

interface UploadUrlResult {
  key: string;
  uploadUrl: string;
  expiresInSeconds: number;
}

interface DownloadUrlResult {
  key: string;
  downloadUrl: string;
  expiresInSeconds: number;
}

const s3Client = new S3Client({
  region: env.AWS_REGION,
  credentials: {
    accessKeyId: env.AWS_ACCESS_KEY_ID,
    secretAccessKey: env.AWS_SECRET_ACCESS_KEY
  }
});

const buildS3Key = (input: CreateUploadUrlInput): string => {
  const safeExtension = input.extension.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
  const safeKind = input.kind;

  return `${safeKind}s/${randomUUID()}.${safeExtension}`;
};

export const mediaService = {
  async createUploadUrl(input: CreateUploadUrlInput): Promise<UploadUrlResult> {
    const key = buildS3Key(input);

    const putCommand = new PutObjectCommand({
      Bucket: env.S3_BUCKET_NAME,
      Key: key,
      ContentType: input.contentType
    });

    const uploadUrl = await getSignedUrl(s3Client, putCommand, {
      expiresIn: env.S3_PRESIGNED_URL_TTL_SECONDS
    });

    return {
      key,
      uploadUrl,
      expiresInSeconds: env.S3_PRESIGNED_URL_TTL_SECONDS
    };
  },

  async createDownloadUrl(key: string): Promise<DownloadUrlResult> {
    const getCommand = new GetObjectCommand({
      Bucket: env.S3_BUCKET_NAME,
      Key: key
    });

    const downloadUrl = await getSignedUrl(s3Client, getCommand, {
      expiresIn: env.S3_PRESIGNED_URL_TTL_SECONDS
    });

    return {
      key,
      downloadUrl,
      expiresInSeconds: env.S3_PRESIGNED_URL_TTL_SECONDS
    };
  }
};
