// Centralized configuration for Backend API URL with automatic fallback
const rawUrl = import.meta.env.VITE_BACKEND_URL;

export const BACKEND_URL =
  rawUrl && rawUrl !== "undefined" && rawUrl.trim() !== ""
    ? rawUrl.replace(/\/$/, "")
    : "https://hadi-home-decor.vercel.app";
