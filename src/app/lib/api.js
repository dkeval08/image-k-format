import axios from "axios";

const LOCAL_API = "http://localhost:8000/api";
const PRODUCTION_API = "https://image-k-format-backend.onrender.com/api";

/**
 * One place for the backend address. The production URL is the fallback so a
 * missing Vercel env var can never point the live site at localhost.
 */
export const API_ORIGIN = (
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "development" ? LOCAL_API : PRODUCTION_API)
).replace(/\/+$/, "");

export const API_BASE_URL = `${API_ORIGIN}/media`;
export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
export const UPLOAD_TIMEOUT_MS = 120000;
const UPLOAD_ATTEMPTS = 3;

const api = axios.create({
  baseURL: API_ORIGIN,
  timeout: 60000,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response?.data || error.message);
    return Promise.reject(error);
  },
);

/**
 * Render's free instance sleeps when idle. Asking for a lightweight endpoint
 * as soon as the page is interactive usually finishes the cold start before
 * anyone reaches the upload panel.
 */
let warmedUp = false;
export function warmUpApi() {
  if (warmedUp || typeof window === "undefined") return;
  warmedUp = true;

  const ping = () => {
    fetch(`${API_ORIGIN}/health`, {
      method: "GET",
      mode: "cors",
      cache: "no-store",
    }).catch(() => {
      // A failed wake-up is harmless; the upload call retries on its own.
    });
  };

  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(ping, { timeout: 3500 });
  } else {
    window.setTimeout(ping, 2000);
  }
}

export async function uploadImage(file, { onRetry } = {}) {
  if (file.size > MAX_UPLOAD_BYTES) {
    const error = new Error("Image is larger than 10 MB");
    error.code = "FILE_TOO_LARGE";
    throw error;
  }

  const formData = new FormData();
  formData.append("image", file);

  for (let attempt = 1; attempt <= UPLOAD_ATTEMPTS; attempt += 1) {
    try {
      const { data } = await axios.post(`${API_BASE_URL}/upload`, formData, {
        timeout: UPLOAD_TIMEOUT_MS,
      });
      return data;
    } catch (error) {
      // A sleeping backend produces a request with no response at all. Retry
      // those, but never retry a real 4xx/5xx answer from the API.
      const isNetworkFailure = !error.response;
      if (!isNetworkFailure || attempt === UPLOAD_ATTEMPTS) throw error;

      onRetry?.(attempt + 1);
      await new Promise((resolve) => setTimeout(resolve, attempt * 2000));
    }
  }

  throw new Error("Upload failed");
}

export function uploadErrorMessage(error) {
  if (error?.code === "FILE_TOO_LARGE") {
    return "That image is larger than 10 MB. Please choose a smaller file.";
  }

  if (error?.code === "ECONNABORTED") {
    return "The upload took too long. Check your connection and try again.";
  }

  if (!error?.response) {
    return "Couldn't reach the image server. It may be waking up — please try again in a few seconds.";
  }

  if (error.response.status === 413) {
    return "That image is too large for the server.";
  }

  const serverMessage = error.response.data?.error;
  if (serverMessage) return `Upload failed: ${serverMessage}`;

  return "Upload failed. Please try a different image.";
}

export default api;
