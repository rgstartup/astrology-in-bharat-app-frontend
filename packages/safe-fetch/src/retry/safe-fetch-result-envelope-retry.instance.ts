// Envelope-aware retry instance.
//
// Combines retry (transient failures) with symmetric backend response envelope
// unwrapping:
//   { success, data, error, meta } -> Result<T> { ok: true, data } | { ok: false, error }
//
// Retry happens at the raw envelope level (network errors retried before
// checking envelope success/failure), then the envelope is unwrapped.

import type { ApiErrorBody, FieldErrors } from "../core/error";
import { ApiError } from "../core/error";
import type { Result } from "../core/result";
import { createSafeFetchResultInstance } from "../core/safe-fetch-result.instance";
import { withRetryResult } from "./retry";
import {
  type EnvelopeResponse,
  type EnvelopeErrorPayload,
  type EnvelopeMeta,
  type EnvelopeResult,
  type SafeFetchEnvelopeInstance,
  EnvelopeError,
} from "../core/safe-fetch-result-envelope.instance";
import {
  getCallSite,
  getCallSiteFromInit,
  withCallSite,
  type SafeFetchInstanceConfig,
  type SafeFetchResultInstance,
  type SafeFetchInit,
} from "../core";

export {
  type EnvelopeResponse,
  type EnvelopeErrorPayload,
  type EnvelopeMeta,
  type EnvelopeResult,
  type SafeFetchEnvelopeInstance,
  EnvelopeError,
};

/**
 * @desc Unwrap a backend envelope Result into an EnvelopeResult.
 * - Network/abort errors (result.ok === false): return { ok: false, data: null, error, meta: undefined }.
 * - Envelope success === false: return { ok: false, data: envelope.data, error, meta: envelope.meta }.
 * - Envelope success === true: return { ok: true, data: envelope.data, meta: envelope.meta }.
 */
async function unwrapEnvelope<
  T,
  TErrorBody extends ApiErrorBody = ApiErrorBody,
>(
  promise: Promise<Result<EnvelopeResponse<T>, TErrorBody>>,
  onError?: SafeFetchInstanceConfig["onError"],
  callSiteStack?: string,
): Promise<EnvelopeResult<T, TErrorBody>> {
  const result = await promise;
  if (!result.ok) {
    return {
      ok: false,
      data: null,
      error: result.error,
      meta: undefined,
    };
  }

  const envelope = result.data;
  if (!envelope.success) {
    const errorBody = new EnvelopeError(
      envelope.error!,
      envelope.meta,
    ).toApiErrorBody();

    const error = new ApiError<TErrorBody>(
      errorBody.statusCode ?? 500,
      envelope.error?.message ?? "Request failed",
      envelope.error as unknown as TErrorBody,
      undefined,
      {
        errorCode: envelope.error?.code,
        fieldErrors: errorBody.fieldErrors,
        callSiteStack,
      },
    );

    if (onError) await onError(error as ApiError<TErrorBody>);
    return {
      ok: false,
      data: (envelope.data as T | null) ?? null,
      error,
      meta: envelope.meta,
    };
  }

  return {
    ok: true,
    data: envelope.data as T,
    meta: envelope.meta,
  };
}

/**
 * @desc Creates a safe-fetch instance that retries on transient failures and
 * automatically unwraps the symmetric backend response envelope. Success
 * returns envelope.data; failure returns a safe-fetch ApiError built from
 * envelope.error.
 *
 * Usage:
 *   const api = createSafeFetchRetryEnvelopeInstance({
 *     baseUrl,
 *     retry: 3,
 *     retryIntervalMs: 1000,
 *   });
 *   const { ok, data, meta } = await api.get("/users");
 */
export function createSafeFetchRetryEnvelopeInstance(
  config: SafeFetchInstanceConfig = {},
): SafeFetchEnvelopeInstance {
  const base = createSafeFetchResultInstance(config);
  const retried = withRetryResult(base, config);

  const callable = (async <T, TErrorBody extends ApiErrorBody = ApiErrorBody>(
    url: string,
    init?: SafeFetchInit,
  ): Promise<EnvelopeResult<T, TErrorBody>> => {
    const callSite = getCallSiteFromInit(init) ?? getCallSite(callable);
    return unwrapEnvelope(
      retried<EnvelopeResponse<T>, TErrorBody>(url, withCallSite(init, callSite)),
      config.onError,
      callSite,
    );
  }) as SafeFetchEnvelopeInstance;

  callable.get = <T, TErrorBody extends ApiErrorBody = ApiErrorBody>(
    url: string,
    init?: SafeFetchInit,
  ) => {
    const callSite = getCallSiteFromInit(init) ?? getCallSite(callable.get);
    return unwrapEnvelope(
      retried.get<EnvelopeResponse<T>, TErrorBody>(url, withCallSite(init, callSite)),
      config.onError,
      callSite,
    );
  };

  callable.post = <T, TErrorBody extends ApiErrorBody = ApiErrorBody>(
    url: string,
    body?: unknown,
    init?: SafeFetchInit,
  ) => {
    const callSite = getCallSiteFromInit(init) ?? getCallSite(callable.post);
    return unwrapEnvelope(
      retried.post<EnvelopeResponse<T>, TErrorBody>(url, body, withCallSite(init, callSite)),
      config.onError,
      callSite,
    );
  };

  callable.put = <T, TErrorBody extends ApiErrorBody = ApiErrorBody>(
    url: string,
    body?: unknown,
    init?: SafeFetchInit,
  ) => {
    const callSite = getCallSiteFromInit(init) ?? getCallSite(callable.put);
    return unwrapEnvelope(
      retried.put<EnvelopeResponse<T>, TErrorBody>(url, body, withCallSite(init, callSite)),
      config.onError,
      callSite,
    );
  };

  callable.patch = <T, TErrorBody extends ApiErrorBody = ApiErrorBody>(
    url: string,
    body?: unknown,
    init?: SafeFetchInit,
  ) => {
    const callSite = getCallSiteFromInit(init) ?? getCallSite(callable.patch);
    return unwrapEnvelope(
      retried.patch<EnvelopeResponse<T>, TErrorBody>(url, body, withCallSite(init, callSite)),
      config.onError,
      callSite,
    );
  };

  callable.delete = <T, TErrorBody extends ApiErrorBody = ApiErrorBody>(
    url: string,
    init?: SafeFetchInit,
  ) => {
    const callSite = getCallSiteFromInit(init) ?? getCallSite(callable.delete);
    return unwrapEnvelope(
      retried.delete<EnvelopeResponse<T>, TErrorBody>(url, withCallSite(init, callSite)),
      config.onError,
      callSite,
    );
  };

  callable.upload = <T, TErrorBody extends ApiErrorBody = ApiErrorBody>(
    url: string,
    body: FormData,
    init?: SafeFetchInit,
  ) => {
    const callSite = getCallSiteFromInit(init) ?? getCallSite(callable.upload);
    return unwrapEnvelope(
      retried.upload<EnvelopeResponse<T>, TErrorBody>(url, body, withCallSite(init, callSite)),
      config.onError,
      callSite,
    );
  };

  /** Inherit config and override with new values — headers are merged, not replaced */
  callable.extend = (overrides: SafeFetchInstanceConfig) =>
    createSafeFetchRetryEnvelopeInstance({
      ...config,
      ...overrides,
      headers: { ...config.headers, ...overrides.headers },
    });

  return callable;
}

/**
 * @desc Default client-only retry envelope instance (no base URL).
 */
export const safeFetchRetryEnvelope: SafeFetchEnvelopeInstance = createSafeFetchRetryEnvelopeInstance();
