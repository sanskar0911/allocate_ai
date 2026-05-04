/**
 * Returns the base URL for backend API calls.
 * - In development: returns "" so that Vite's proxy (/api → localhost:5000) handles it.
 * - In production: returns the deployed Render backend URL from the env variable.
 */
export const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "";
