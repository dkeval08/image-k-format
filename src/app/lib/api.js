import axios from "axios";

// The Next rewrite in next.config.mjs forwards /backend/* to the Render API.
// Talking to our own origin avoids cross-site DNS, CORS and cold-connection
// failures that made the upload request fail before it reached the server.
const PROXY_ORIGIN = "/backend";

// Optional escape hatch for a local backend or direct-backend debugging.
const DIRECT_ORIGIN = process.env.NEXT_PUBLIC_API_DIRECT_URL;

export const API_ORIGIN = (DIRECT_ORIGIN || PROXY_ORIGIN).replace(/\/+$/, "");

export const API_BASE_URL = `${API_ORIGIN}/media`;
export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
export const UPLOAD_TIMEOUT_MS = 120000;
const UPLOAD_ATTEMPTS = 3;
const RETRYABLE_STATUS = new Set([408, 425, 429, 502, 503, 504]);

function isRetryableRequest(error) {
  if (!error.response) return true;
  return (
    RETRYABLE_STATUS.has(error.response.status) || error.response.status >= 500
  );
}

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
      cache: "no-store",
    }).catch(() => {
      // A failed wake-up is harmless; the upload call retries on its own.
    });
  };

  // Start immediately, then retry once after a few seconds in case the first
  // attempt raced the page's network setup.
  ping();
  window.setTimeout(ping, 8000);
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
      // This stays on our own origin and is forwarded to the API by the Next
      // rewrite. The browser therefore never opens a cross-site upload
      // connection that flaky DNS or filtering can reset.
      const { data } = await axios.post(`${API_BASE_URL}/upload`, formData, {
        timeout: UPLOAD_TIMEOUT_MS,
      });
      return data;
    } catch (error) {
      // A sleeping backend produces a request with no response at all, and
      // the proxy reports a sleeping instance as 502/503/504. Retry those,
      // but never retry a real answer from the API such as a 413.
      if (!isRetryableRequest(error) || attempt === UPLOAD_ATTEMPTS) throw error;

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

  if ([502, 503, 504].includes(error.response.status)) {
    return "The image server is unavailable right now. Please try again in a moment.";
  }

  const apiError = error.response.data?.error;
  const serverMessage =
    typeof apiError === "string" ? apiError : apiError?.message;
  if (serverMessage) return `Upload failed: ${serverMessage}`;

  return "Upload failed. Please try a different image.";
}

export default api;
