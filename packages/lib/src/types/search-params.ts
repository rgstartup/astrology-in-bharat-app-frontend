/**
 * Next.js 16 App Router searchParams value union.
 */
export type SearchParamValue = string | string[] | undefined;

/**
 * Resolved Next.js 16 searchParams dictionary (after awaiting `SearchParams`).
 */
export type ResolvedSearchParams = Record<string, SearchParamValue>;

/**
 * Next.js 16 async `searchParams` prop type for Server Components and parallel routes.
 */
export type SearchParams = Promise<ResolvedSearchParams>;
