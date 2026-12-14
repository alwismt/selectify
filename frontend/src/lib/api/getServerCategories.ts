import { cache } from "react";
import type { ApiCategory } from "@/types/category";
import { parseCategoriesResponse } from "@selectify/shared";
import { apiUrl, API_PATHS } from "./config";

/**
 * Server-only: fetches the public category tree from GET /categories.
 * Returns null on request failure or invalid payload.
 */
export const getServerCategories = cache(async function getServerCategories(): Promise<
  ApiCategory[] | null
> {
  const url = apiUrl(API_PATHS.categories);

  try {
    const res = await fetch(url, {
      method: "GET",
      cache: "no-store",
    });
    if (!res.ok) return null;

    const data: unknown = await res.json();
    return parseCategoriesResponse(data);
  } catch {
    return null;
  }
});
