import { client } from "./client";
import type { QueryParams } from "next-sanity";

/**
 * Sanity fetch that returns a fallback value instead of throwing.
 * Prevents build-time errors when Sanity credentials are not yet configured.
 */
export async function safeFetch<T>(
  query: string,
  params?: QueryParams,
  fallback?: T
): Promise<T> {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_PROJECT_ID === "placeholder") {
    return (fallback ?? ([] as unknown as T));
  }
  try {
    if (params) {
      return await client.fetch<T>(query, params);
    }
    return await client.fetch<T>(query);
  } catch {
    return (fallback ?? ([] as unknown as T));
  }
}
