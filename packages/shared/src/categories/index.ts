import type { ApiCategory } from "../types/category";
import { isApiCategory } from "../types/category";

/** Validate GET /categories payload. */
export function parseCategoriesResponse(data: unknown): ApiCategory[] | null {
  if (!Array.isArray(data)) return null;
  if (!data.every(isApiCategory)) return null;
  return data;
}

/**
 * Flatten category tree into a display list for carousels.
 * Prefers active top-level categories; falls back to active children when a
 * parent has no usable children of its own for browsing.
 */
export function flattenCategoriesForBrowse(
  tree: ApiCategory[],
  options?: { max?: number; activeOnly?: boolean }
): ApiCategory[] {
  const activeOnly = options?.activeOnly ?? true;
  const max = options?.max ?? 20;

  const roots = tree.filter((c) => (activeOnly ? c.isActive : true));
  const result: ApiCategory[] = [];

  for (const root of roots) {
    if (result.length >= max) break;
    const children = (root.children ?? []).filter((c) =>
      activeOnly ? c.isActive : true
    );
    if (children.length > 0) {
      for (const child of children) {
        if (result.length >= max) break;
        result.push(child);
      }
    } else {
      result.push(root);
    }
  }

  return result;
}
