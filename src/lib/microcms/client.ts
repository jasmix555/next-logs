import "server-only";
import { env } from "@/config/env";

export class MicroCMSError extends Error {
  constructor(
    endpoint: string,
    readonly status: number,
  ) {
    super(`microCMS GET ${endpoint} failed: ${status}`);
  }
}

// Ids come from URLs, so check them before putting one in a path or filter.
export const isContentId = (value: string) => /^[\w-]+$/.test(value);

export async function microcmsGet<T>(
  endpoint: string,
  query: Record<string, string | number | undefined> = {},
): Promise<T> {
  const url = new URL(
    `https://${env.microcmsServiceDomain}.microcms.io/api/v1/${endpoint}`,
  );
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined) url.searchParams.set(key, String(value));
  }

  const response = await fetch(url, {
    headers: { "X-MICROCMS-API-KEY": env.microcmsApiKey },
  });
  if (!response.ok) {
    throw new MicroCMSError(endpoint, response.status);
  }
  // A promise to the compiler, not a check: nothing verifies the JSON is a T.
  return (await response.json()) as T;
}

/** One item by id, or null if it doesn't exist. */
export async function microcmsGetById<T>(
  endpoint: string,
  id: string,
  query?: Record<string, string | undefined>,
): Promise<T | null> {
  if (!isContentId(id)) return null;
  try {
    return await microcmsGet<T>(`${endpoint}/${id}`, query);
  } catch (error) {
    if (error instanceof MicroCMSError && error.status === 404) return null;
    throw error;
  }
}
