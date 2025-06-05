// utils/uploadImages.js
"use client";

import url from "../api/api";
import { handleApiError } from "./ErrorHandling";

/**
 * Uploads images to backend and returns uploaded URLs
 * @param {File[]} files - array of File objects
 * @returns {Promise<string[]>} -
 */
export const uploadImages = async (files) => {
  const formData = new FormData();
  files.forEach((file) => formData.append("files", file));

  try {
    const res = await fetch(`${url}merchant/upload`, {
      method: "POST",
      body: formData,
    });
    const { urls } = await res.json();
    return urls;
  } catch (err) {
    console.error(err);
    handleApiError(err);
    return [];
  }
};
