import crypto from "crypto";
import path from "path";
import fs from "fs/promises";
import { fileURLToPath } from "url";

import supabase from "../../config/supabase.js";

const BUCKET_NAME = process.env.SUPABASE_BUCKET || "project-images";

const IMAGE_ROOT = path.resolve(
  fileURLToPath(new URL("../../images/", import.meta.url)),
);

const extensionByMimeType = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

// Upload image to Supabase
export const saveImage = async ({ file, folder }) => {
  if (!file || !file.buffer) {
    throw new Error("Image file is required");
  }

  const extension = extensionByMimeType[file.mimetype];

  if (!extension) {
    throw new Error("Unsupported image type");
  }

  if (!folder || !/^[a-zA-Z0-9_-]+$/.test(folder)) {
    throw new Error("Invalid image folder");
  }

  const fileName = `${Date.now()}-${crypto.randomUUID()}${extension}`;

  const filePath = `${folder}/${fileName}`;

  const { error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(filePath, file.buffer, {
      contentType: file.mimetype,
      cacheControl: "3600",
      upsert: false,
    });

  if (error) {
    throw new Error(`Image upload failed: ${error.message}`);
  }

  const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(filePath);

  return data.publicUrl;
};

// Delete image from Supabase or legacy local storage
export const deleteImage = async (imagePath) => {
  if (!imagePath) return;

  // New Supabase image URL
  if (imagePath.startsWith(process.env.SUPABASE_URL)) {
    const url = new URL(imagePath);

    const marker = `/storage/v1/object/public/${BUCKET_NAME}/`;

    const index = url.pathname.indexOf(marker);

    if (index === -1) {
      throw new Error("Invalid Supabase image URL");
    }

    const filePath = decodeURIComponent(
      url.pathname.slice(index + marker.length),
    );

    if (!filePath || filePath.includes("..")) {
      throw new Error("Invalid image path");
    }

    const { error } = await supabase.storage
      .from(BUCKET_NAME)
      .remove([filePath]);

    if (error) {
      throw new Error(`Image deletion failed: ${error.message}`);
    }

    return;
  }

  // Old local image paths (backward compatibility)
  if (!imagePath.startsWith("/images/")) {
    return;
  }

  const cleanPath = imagePath.substring(1);

  const absolutePath = path.resolve(IMAGE_ROOT, "..", cleanPath);

  if (!absolutePath.startsWith(`${IMAGE_ROOT}${path.sep}`)) {
    throw new Error("Invalid local image path");
  }

  try {
    await fs.unlink(absolutePath);
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error;
    }
  }
};
