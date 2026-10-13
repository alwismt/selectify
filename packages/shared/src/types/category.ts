/** Home carousel category tile (static marketing data). */
export type Category = {
  title: string;
  id: number;
  img: string;
};

/** Hierarchical category from GET /categories. */
export type ApiCategory = {
  categoryId: number;
  name: string;
  slug: string;
  parentId?: number;
  isActive: boolean;
  children?: ApiCategory[];
};

export function isApiCategory(value: unknown): value is ApiCategory {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;

  if (
    typeof item.categoryId !== "number" ||
    typeof item.name !== "string" ||
    typeof item.slug !== "string" ||
    typeof item.isActive !== "boolean"
  ) {
    return false;
  }

  if (item.parentId !== undefined && typeof item.parentId !== "number") {
    return false;
  }

  if (item.children !== undefined) {
    if (!Array.isArray(item.children)) return false;
    if (!item.children.every(isApiCategory)) return false;
  }

  return true;
}
