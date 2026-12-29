import {
  type IExpert,
  normalizeSearchParams,
  type PaginationMeta,
  type ResolvedSearchParams,
} from "@repo/lib";
import { fetchExpertsServer } from "./api/fetch-experts";
import allowedParams from "./data/allowed-params";
import ExpertList, { type ExpertListDataProps } from "./components/expert-list.component";

export interface ExpertListProps {
  searchParams: ResolvedSearchParams;
  title?: string;
}

async function getInitialExpertListProps({
  searchParams,
  title,
}: ExpertListProps): Promise<ExpertListDataProps> {
  const normalized = normalizeSearchParams(searchParams);
  const queryParams = new URLSearchParams({
    limit: "20",
    page: "1",
  });

  for (const key of Object.keys(normalized)) {
    if (key === "specializationSlugs") continue;
    if (allowedParams.includes(key) && normalized[key]) {
      queryParams.set(key, normalized[key]);
    }
  }

  const rawSpecializationSlugs = searchParams.specializationSlugs;
  if (Array.isArray(rawSpecializationSlugs)) {
    for (const item of rawSpecializationSlugs) {
      if (item) {
        queryParams.append("specializationSlugs", item);
      }
    }
  } else if (rawSpecializationSlugs) {
    queryParams.append("specializationSlugs", rawSpecializationSlugs);
  }

  const params = queryParams.toString();

  const result = await fetchExpertsServer(params);

  const listProps: ExpertListDataProps = {
    initialExperts: [] as IExpert[],
    initialPagination: undefined,
    initialError: undefined,
    title,
  };

  if (!result.ok) {
    listProps.initialError = result.error?.message;
    return listProps;
  }

  listProps.initialExperts = result.data || [];
  listProps.initialPagination = result.meta?.pagination as
    | PaginationMeta
    | undefined;
  return listProps;
}

/**
 * Server Component entry for the home Featured Experts section.
 */
export async function ExpertSliderList({
  searchParams,
  title,
}: ExpertListProps) {
  const initialProps = await getInitialExpertListProps({
    searchParams,
    title,
  });

  return <ExpertList {...initialProps} />;
}

export default ExpertSliderList;
