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
    if (key === "specializations") continue;
    if (allowedParams.includes(key) && normalized[key]) {
      queryParams.set(key, normalized[key]);
    }
  }

  const rawSpecializations = searchParams.specializations;
  if (Array.isArray(rawSpecializations)) {
    for (const item of rawSpecializations) {
      if (item) {
        queryParams.append("specializations", item);
      }
    }
  } else if (rawSpecializations) {
    queryParams.append("specializations", rawSpecializations);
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
