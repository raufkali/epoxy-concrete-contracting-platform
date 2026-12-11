import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

function getR2Env() {
  const accountId = (process.env.R2_ACCOUNT_ID || "").trim();
  const accessKeyId = (process.env.R2_ACCESS_KEY_ID || "").trim();
  const secretAccessKey = (process.env.R2_SECRET_ACCESS_KEY || "").trim();
  const bucketName = (process.env.R2_BUCKET_NAME || "hazrat-bilal").trim();
  const rawEndpoint = (process.env.R2_ENDPOINT || "").trim().replace(/\/+$/, "");
  const endpoint =
    rawEndpoint ||
    (accountId ? `https://${accountId}.r2.cloudflarestorage.com` : "");
  const publicUrlBase = (
    process.env.R2_PUBLIC_URL || `https://pub-${accountId || "r2"}.r2.dev`
  )
    .trim()
    .replace(/\/+$/, "");

  return {
    accountId,
    accessKeyId,
    secretAccessKey,
    bucketName,
    endpoint,
    publicUrlBase,
  };
}

export function hasR2Config(): boolean {
  const { accessKeyId, secretAccessKey, endpoint } = getR2Env();
  return Boolean(accessKeyId && secretAccessKey && endpoint);
}

export function getR2Client(): S3Client {
  const { accessKeyId, secretAccessKey, endpoint } = getR2Env();
  if (!accessKeyId || !secretAccessKey || !endpoint) {
    throw new Error("Cloudflare R2 credentials are not configured.");
  }

  return new S3Client({
    region: "auto",
    endpoint,
    forcePathStyle: true,
    credentials: {
      accessKeyId,
      secretAccessKey,
    },
    requestChecksumCalculation: "WHEN_REQUIRED",
    responseChecksumValidation: "WHEN_REQUIRED",
  });
}

export function getR2BucketName(): string {
  return getR2Env().bucketName;
}

export function getR2PublicUrl(key: string): string {
  const { publicUrlBase } = getR2Env();
  return `${publicUrlBase}/${key.replace(/^\//, "")}`;
}

export async function createPresignedUploadUrl(
  key: string,
  contentType: string,
  expiresIn = 300
): Promise<{ uploadUrl: string; publicUrl: string }> {
  const client = getR2Client();
  const command = new PutObjectCommand({
    Bucket: getR2BucketName(),
    Key: key,
    ContentType: contentType,
  });

  const uploadUrl = await getSignedUrl(client, command, { expiresIn });
  const publicUrl = getR2PublicUrl(key);

  return { uploadUrl, publicUrl };
}

export async function deleteR2Object(key: string): Promise<void> {
  const client = getR2Client();
  const command = new DeleteObjectCommand({
    Bucket: getR2BucketName(),
    Key: key,
  });
  await client.send(command);
}

export async function getR2Json<T>(
  key: string,
  timeoutMs = 3500
): Promise<{ ok: boolean; found: boolean; data?: T }> {
  if (!hasR2Config()) return { ok: false, found: false };
  try {
    const client = getR2Client();
    const res = await client.send(
      new GetObjectCommand({
        Bucket: getR2BucketName(),
        Key: key,
      }),
      { abortSignal: AbortSignal.timeout(timeoutMs) }
    );
    const text = await res.Body?.transformToString("utf8");
    if (!text) return { ok: true, found: false };
    return { ok: true, found: true, data: JSON.parse(text) as T };
  } catch (err: unknown) {
    const code =
      (err as { name?: string; Code?: string })?.name ||
      (err as { Code?: string })?.Code;
    if (code === "NoSuchKey") {
      return { ok: true, found: false };
    }
    console.error("R2 getR2Json error:", err);
    return { ok: false, found: false };
  }
}

export async function putR2Json(
  key: string,
  data: unknown,
  timeoutMs = 4500
): Promise<boolean> {
  if (!hasR2Config()) return false;
  try {
    const client = getR2Client();
    await client.send(
      new PutObjectCommand({
        Bucket: getR2BucketName(),
        Key: key,
        Body: JSON.stringify(data, null, 2),
        ContentType: "application/json",
      }),
      { abortSignal: AbortSignal.timeout(timeoutMs) }
    );
    return true;
  } catch (err) {
    console.error("R2 putR2Json error:", err);
    return false;
  }
}

export async function putR2Buffer(
  key: string,
  body: Buffer,
  contentType: string,
  timeoutMs = 8000
): Promise<{ url: string | null; error?: string }> {
  if (!hasR2Config()) {
    return { url: null, error: "R2 environment variables are missing." };
  }
  try {
    const client = getR2Client();
    await client.send(
      new PutObjectCommand({
        Bucket: getR2BucketName(),
        Key: key,
        Body: body,
        ContentType: contentType,
      }),
      { abortSignal: AbortSignal.timeout(timeoutMs) }
    );
    return { url: getR2PublicUrl(key) };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("R2 putR2Buffer error:", err);
    return { url: null, error: message };
  }
}
