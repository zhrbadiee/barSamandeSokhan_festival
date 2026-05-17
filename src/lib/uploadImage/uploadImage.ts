//uploadImage.ts
import fs from "fs/promises";
import path from "path";
import crypto from "crypto";

const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

export interface UploadResult {
  url: string;
  fileName: string;
  mimeType: string;
  size: number;
}

export async function uploadImage(
  file: File,
  folder: string,
  maxSize: number,
): Promise<UploadResult> {
  if (!allowedTypes.includes(file.type)) {
    throw new Error("Invalid file type");
  }
  if (file.size > maxSize) {
    throw new Error("File size is too large");
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const fileName = `${Date.now()}-${file.name}`;
  const uploadDir = path.join(process.cwd(), "public", "images", folder);

  await fs.mkdir(uploadDir, { recursive: true });

  const filePath = path.join(uploadDir, fileName);

  await fs.writeFile(filePath, buffer);

  return {
    url: `/images/${folder}/${fileName}`,
    fileName,
    mimeType: file.type,
    size: file.size,
  };
}
