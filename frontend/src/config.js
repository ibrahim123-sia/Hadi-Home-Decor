// Centralized configuration for Backend API URL
const rawUrl = import.meta.env.VITE_BACKEND_URL;
const defaultUrl = "https://hadi-home-decor.vercel.app";

export const BACKEND_URL = (
  rawUrl && rawUrl !== "undefined" && rawUrl.trim() !== ""
    ? rawUrl
    : defaultUrl
).replace(/\/$/, "");
