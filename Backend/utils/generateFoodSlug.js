import crypto from "crypto";

export const generateFoodSlug = (name) => {
  if (!name || !name.trim()) {
    throw new Error("Food name is required");
  }

  const baseSlug = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  if (!baseSlug) {
    throw new Error("Invalid food name");
  }

  const uniqueCode = crypto.randomBytes(4).toString("hex");

  return `${baseSlug}-${uniqueCode}`;
};
