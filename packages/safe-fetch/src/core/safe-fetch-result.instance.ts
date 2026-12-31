import {
  SafeFetchResultInstance,
  SafeFetchInstanceConfig,
  SafeFetchInit,
  executeFetch,
  getCallSite,
  getCallSiteFromInit,
  toResult,
  mergeHeaders,
  withBody,
} from "./index";
import { ApiErrorBody } from "./error";

/**
 * @desc Creates a reusable safeFetchResult instance returning Result<T> discriminated union ({ ok: true, data } | { ok: false, error }).
 */
export function createSafeFetchResultInstance(
  config: SafeFetchInstanceConfig = {},
): SafeFetchResultInstance {
  const instance = (<T, TErrorBody extends ApiErrorBody = ApiErrorBody>(
    url: string,
    init?: SafeFetchInit,
  ) => {
    const callSite = getCallSiteFromInit(init) ?? getCallSite(instance);
    return toResult(executeFetch<T, TErrorBody>(url, init, config, callSite));
  }) as SafeFetchResultInstance;

  instance.get = <T, TErrorBody extends ApiErrorBody = ApiErrorBody>(
    url: string,
    init?: SafeFetchInit,
  ) => {
    const callSite = getCallSiteFromInit(init) ?? getCallSite(instance.get);
    return toResult(
      executeFetch<T, TErrorBody>(
        url,
        { method: "GET", ...init },
        config,
        callSite,
      ),
    );
  };

  instance.post = <T, TErrorBody extends ApiErrorBody = ApiErrorBody>(
    url: string,
    body?: unknown,
    init?: SafeFetchInit,
  ) => {
    const callSite = getCallSiteFromInit(init) ?? getCallSite(instance.post);
    return toResult(
      executeFetch<T, TErrorBody>(
        url,
        { ...withBody("POST", body), ...init },
        config,
        callSite,
      ),
    );
  };

  instance.put = <T, TErrorBody extends ApiErrorBody = ApiErrorBody>(
    url: string,
    body?: unknown,
    init?: SafeFetchInit,
  ) => {
    const callSite = getCallSiteFromInit(init) ?? getCallSite(instance.put);
    return toResult(
      executeFetch<T, TErrorBody>(
        url,
        { ...withBody("PUT", body), ...init },
        config,
        callSite,
      ),
    );
  };

  instance.patch = <T, TErrorBody extends ApiErrorBody = ApiErrorBody>(
    url: string,
    body?: unknown,
    init?: SafeFetchInit,
  ) => {
    const callSite = getCallSiteFromInit(init) ?? getCallSite(instance.patch);
    return toResult(
      executeFetch<T, TErrorBody>(
        url,
        { ...withBody("PATCH", body), ...init },
        config,
        callSite,
      ),
    );
  };

  instance.delete = <T, TErrorBody extends ApiErrorBody = ApiErrorBody>(
    url: string,
    init?: SafeFetchInit,
  ) => {
    const callSite = getCallSiteFromInit(init) ?? getCallSite(instance.delete);
    return toResult(
      executeFetch<T, TErrorBody>(
        url,
        { method: "DELETE", ...init },
        config,
        callSite,
      ),
    );
  };

  instance.upload = <T, TErrorBody extends ApiErrorBody = ApiErrorBody>(
    url: string,
    body: FormData,
    init?: SafeFetchInit,
  ) => {
    const callSite = getCallSiteFromInit(init) ?? getCallSite(instance.upload);
    return toResult(
      executeFetch<T, TErrorBody>(
        url,
        { ...withBody("POST", body), ...init },
        config,
        callSite,
      ),
    );
  };

  instance.extend = (overrides: SafeFetchInstanceConfig) =>
    createSafeFetchResultInstance({
      ...config,
      ...overrides,
      headers: mergeHeaders(config.headers, overrides.headers),
    });

  return instance;
}
