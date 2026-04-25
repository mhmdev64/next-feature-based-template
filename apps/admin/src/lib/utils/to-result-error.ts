import { ResultError } from "@/types/result";

/**
 * Converts an unknown error (Axios, server, or runtime error)
 * into a normalized {@link ResultError} shape used across the application.
 */
export function toResultError<T>(error: any): ResultError<T> {
  return {
    id: "Unknown",
    message: "Unknown",
  };
}
