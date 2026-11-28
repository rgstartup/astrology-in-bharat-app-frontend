import type {
  ResolvedSearchParams,
  SearchParamValue,
} from "../types/search-params";

/**
 * Normalizes a single Next.js 16 searchParams value (`string | string[] | undefined`)
 * into a trimmed non-empty string, or `undefined` when absent/blank.
 */
export function normalizeSearchParam(
  value: SearchParamValue,
): string | undefined {
  const raw = Array.isArray(value) ? value[0] : value;
  if (typeof raw !== "string") {
    return undefined;
  }

  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

/**
 * Normalizes a resolved Next.js 16 `ResolvedSearchParams` object into a flat
 * `Record<string, string>`, taking the first value for array params and omitting
 * empty/undefined entries.
 */
export function normalizeSearchParams(
  params: ResolvedSearchParams | undefined | null,
): Record<string, string> {
  if (!params) {
    return {};
  }

  const normalized: Record<string, string> = {};
  for (const [key, value] of Object.entries(params)) {
    const clean = normalizeSearchParam(value);
    if (clean !== undefined) {
      normalized[key] = clean;
    }
  }

  return normalized;
}
