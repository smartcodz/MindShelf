import axios from "axios";

const baseURL: string = import.meta.env.VITE_API_URL;

if (!baseURL) {
  throw new Error(
    "VITE_API_URL is missing. Create a .env file with VITE_API_URL=http://localhost:3001 and restart the dev server.",
  );
}

export const api = axios.create({
  baseURL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// True when the server answered "404 Not Found".
// Pages use this so they never need to import axios themselves.
export function isNotFoundError(error: unknown): boolean {
  return axios.isAxiosError(error) && error.response?.status === 404;
}

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (error.code === "ECONNABORTED") {
      return "The server took too long to respond. Please try again.";
    }

    if (!error.response) {
      return "We could not reach the server. Check your internet connection and make sure the API is running.";
    }

    const status = error.response.status;

    if (status === 404) {
      return "We could not find what you asked for.";
    }

    if (status >= 500) {
      return "Something went wrong on the server. Please try again in a moment.";
    }

    return `The request failed (status ${status}). Please try again.`;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}
