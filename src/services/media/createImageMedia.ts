// createImageMedia.ts
import { prisma } from "@/lib/prisma";
import { uploadImage } from "@/lib/uploadImage/uploadImage";

export async function createImageMedia(
  file: File,
  folder: string,
  maxSize: number,
  alt?: string,
  uploaderId?: string,
) {
  const upload = await uploadImage(file, folder, maxSize);

  if (!upload) return null;

  const media = await prisma.media.create({
    data: {
      url: upload.url,
      fileName: upload.fileName,
      mimeType: upload.mimeType,
      size: upload.size,
      alt: alt ?? null,
      uploaderId: uploaderId ?? null,
    },
  });

  return media;
}
