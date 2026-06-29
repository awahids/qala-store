const SEARCH_COLUMNS = ["name", "brand", "short_desc"] as const;

function sanitizePostgrestSearch(search: string): string {
  return search
    .replace(/[,().%_]/g, " ")
    .replace(/[^\p{L}\p{N}\s&/+:-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function buildProductSearchFilter(search: string): string | null {
  const term = sanitizePostgrestSearch(search);
  if (!term) return null;

  const pattern = `%${term}%`;
  return SEARCH_COLUMNS.map((column) => `${column}.ilike.${pattern}`).join(",");
}
