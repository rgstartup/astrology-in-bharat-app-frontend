import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { decodeToken } from "@repo/lib";
import { api, API_ROUTES, AUTH_COOKIE_NAMES } from "./actions";
import {
  setAccessToken,
  setRefreshToken,
  clearAuthCookies,
} from "./actions/cookie";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { withCallbackUrl } from "./utils/getPathnameOrDefault";
import { PATHS } from "@repo/routes";
import { cookies } from "next/headers";

const handleI18nRouting = createMiddleware(routing);

/**
 * Auth redirects end the middleware chain before `handleI18nRouting` can
 * return its response. Copy its locale cookie onto those redirects so locale
 * negotiation works on the very first redirected request as well.
 */
function withI18nCookies(response: NextResponse, request: NextRequest) {
  const i18nResponse = handleI18nRouting(request);

  for (const cookie of i18nResponse.cookies.getAll()) {
    response.cookies.set(cookie);
  }

  return response;
}

const PROTECTED_ROUTES = ["/client", "/my-account", "/consultation"];
const isProtectedRoute = (pathname: string) =>
  PROTECTED_ROUTES.some((prefix) => pathname.startsWith(prefix));

const AUTH_ROUTES = ["/login", "/sign-in", "/register"];
const isAuthRoute = (pathname: string) => AUTH_ROUTES.includes(pathname);

const getPathnameWithoutLocale = (pathname: string) => {
  const segments = pathname.split("/");
  if (segments[1] && routing.locales.includes(segments[1] as any)) {
    return "/" + segments.slice(2).join("/");
  }
  return pathname;
};

/** Outcome of one refresh round-trip, shared by every request using the same token. */
type RefreshOutcome =
  | { ok: true; accessToken: string; refreshToken: string }
  | { ok: false; error?: unknown; data?: unknown };

/**
 * In-flight refreshes keyed by the presented refresh token.
 *
 * The backend rotates the refresh secret on every refresh, so two parallel
 * requests (a navigation and a prefetch) that present the same token
 * invalidate each other: the loser gets a 401 and is logged out — even in the
 * middle of a live consultation. Sharing one round-trip per token keeps
 * every request on the same result.
 */
const inflightRefreshes = new Map<string, Promise<RefreshOutcome>>();

/**
 * Performs the refresh round-trip against the backend.
 *
 * @param refreshToken - Refresh token presented to the backend.
 * @returns The refresh outcome, never throws.
 */
async function performRefresh(refreshToken: string): Promise<RefreshOutcome> {
  try {
    const cookieStore = await cookies();

    const result = await api
      .extend({
        headers: {
          Cookie: cookieStore.toString(),
        },
      })
      .post<{
        accessToken: string;
        refreshToken: string;
      }>(API_ROUTES.AUTH.REFRESH, { refreshToken });

    const data = result.ok ? result.data : null;
    const error = result.ok ? null : result.error;

    if (error || !data?.accessToken || !data.refreshToken) {
      return { ok: false, error, data };
    }

    return {
      ok: true,
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
    };
  } catch (error) {
    return { ok: false, error };
  }
}

/**
 * Runs a refresh, reusing the round-trip already in flight for the token.
 *
 * @param refreshToken - Refresh token presented to the backend.
 * @returns The shared refresh outcome.
 */
function refreshOnce(refreshToken: string): Promise<RefreshOutcome> {
  const inflight = inflightRefreshes.get(refreshToken);
  if (inflight) return inflight;

  const pending = performRefresh(refreshToken).finally(() => {
    inflightRefreshes.delete(refreshToken);
  });
  inflightRefreshes.set(refreshToken, pending);
  return pending;
}

async function refreshSession(
  refreshToken: string,
  request: NextRequest,
  pathname: string,
  isProtected: boolean,
  redirect = false,
) {
  const outcome = await refreshOnce(refreshToken);

  if (!outcome.ok) {
    console.log(
      "[Proxy:refreshSessionFailed]: ",
      "error:",
      outcome.error,
      "data:",
      outcome.data,
      "refreshToken:",
      refreshToken,
    );
    return redirectToLogout(request, pathname, isProtected);
  }

  const response = redirect
    ? redirectToCallback(request)
    : handleI18nRouting(request);

  setAccessToken(response.cookies, outcome.accessToken);
  setRefreshToken(response.cookies, outcome.refreshToken);

  return response;
}

/**
 * Background requests (Server Action POSTs, RSC navigations/prefetches) also
 * pass through this proxy, but a redirect response to a background `fetch`
 * never navigates the SPA — while its `Set-Cookie` headers still clear the
 * cookies. That leaves cleared cookies + stale auth store + no redirect.
 * Answer those with 401 JSON (cookies still cleared) so the client store —
 * the only thing that can reset SPA state — picks it up via `init()`.
 */
const isBackgroundRequest = (request: NextRequest): boolean =>
  request.headers.has("next-action") || request.headers.has("rsc");

const sessionExpiredResponse = (request: NextRequest): NextResponse => {
  const response = NextResponse.json(
    {
      code: "SESSION_EXPIRED",
      message: "Session expired. Please login again.",
    },
    { status: 401 },
  );
  clearAuthCookies(response.cookies);
  return response;
};

const redirectToLogout = (
  request: NextRequest,
  pathname: string,
  isProtected: boolean,
): NextResponse => {
  const normalized = getPathnameWithoutLocale(pathname);
  if (isBackgroundRequest(request)) {
    return sessionExpiredResponse(request);
  }
  const baseTarget = isProtected ? "/login" : normalized || "/";
  const callback =
    isProtected &&
    normalized &&
    normalized !== "/" &&
    !normalized.startsWith("/login") &&
    !normalized.startsWith("/sign-in")
      ? normalized
      : null;

  const targetUrlStr = withCallbackUrl(baseTarget, callback);
  const url = new URL(targetUrlStr, request.url);
  url.searchParams.set("logout", "1");

  console.log(
    `[Proxy:redirectToLogout] Clearing auth cookies and redirecting to: ${url.pathname}${url.search}`,
  );

  const response = withI18nCookies(NextResponse.redirect(url), request);
  clearAuthCookies(response.cookies);
  return response;
};

const redirectToLogin = (
  request: NextRequest,
  pathname: string,
): NextResponse => {
  if (isBackgroundRequest(request)) {
    return sessionExpiredResponse(request);
  }
  const normalized = getPathnameWithoutLocale(pathname);
  const target = withCallbackUrl(
    PATHS.LOGIN as string,
    normalized && normalized !== "/" ? normalized : null,
  );
  const url = new URL(target, request.url);
  return withI18nCookies(NextResponse.redirect(url), request);
};

const redirectToCallback = (request: NextRequest): NextResponse => {
  let redirectRoute = PATHS.DASHBOARD.ROOT as string;
  const callback_url =
    request.nextUrl.searchParams.get("callback_url") ||
    request.nextUrl.searchParams.get("callbackUrl");

  if (callback_url && callback_url !== "/") {
    redirectRoute = getPathnameWithoutLocale(callback_url);
  }

  const url = new URL(redirectRoute, request.url);

  return withI18nCookies(NextResponse.redirect(url), request);
};

const checkTokenAboutToExpire = (accessToken: string) => {
  const payload = decodeToken(accessToken);

  if (!payload || !payload.exp) return true;

  const expiryTime = payload.exp * 1000;
  const currentTime = Date.now();
  const fiveMinutesInMs = 5 * 60 * 1000;

  return expiryTime - currentTime < fiveMinutesInMs;
};

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const normalizedPathname = getPathnameWithoutLocale(pathname);

  const isPathProtected = isProtectedRoute(normalizedPathname);
  const isPathAuth = isAuthRoute(normalizedPathname);

  const accessToken = request.cookies.get(
    AUTH_COOKIE_NAMES.ACCESS_TOKEN,
  )?.value;
  const refreshToken = request.cookies.get(
    AUTH_COOKIE_NAMES.REFRESH_TOKEN,
  )?.value;

  /*
   * 1. Auth routes (/sign-in, /register)
   *
   * If already authenticated with a valid token, don't allow /sign-in or /register.
   * If access token is expired/invalid:
   *   - If refresh token exists, try refreshing.
   *   - If no refresh token or refresh fails, clear cookies and allow viewing auth page.
   */
  if (isPathAuth) {
    if (accessToken) {
      const isExpired = checkTokenAboutToExpire(accessToken);
      if (!isExpired) {
        return redirectToCallback(request);
      }

      if (refreshToken) {
        return refreshSession(
          refreshToken,
          request,
          pathname,
          isPathProtected,
          true,
        );
      }

      // Expired accessToken and no refreshToken -> clear cookies and allow viewing auth page
      const response = handleI18nRouting(request);
      clearAuthCookies(response.cookies);
      return response;
    }

    if (refreshToken) {
      return refreshSession(
        refreshToken,
        request,
        pathname,
        isPathProtected,
        true,
      );
    }

    return handleI18nRouting(request);
  }

  /*
   * 2. Access token exists
   *
   * Check whether it needs rotation or is expired.
   */
  if (accessToken) {
    const tokenAboutToExpire = checkTokenAboutToExpire(accessToken);

    if (!tokenAboutToExpire) {
      return handleI18nRouting(request);
    }

    /*
     * Access token is about to expire or already expired.
     * Try refresh regardless of the route.
     */
    if (refreshToken) {
      console.log(
        `[Proxy] Access token expiring/expired for "${normalizedPathname}" -> initiating session refresh`,
      );
      return refreshSession(refreshToken, request, pathname, isPathProtected);
    }

    /*
     * No refresh token available to refresh with!
     * Refreshing the token has failed.
     * Clear the expired/invalid accessToken cookie and reset client state!
     */
    return redirectToLogout(request, pathname, isPathProtected);
  }

  /*
   * 3. No access token
   *
   * Try refresh if refresh token exists,
   * regardless of whether the route is protected.
   */
  if (refreshToken) {
    return refreshSession(refreshToken, request, pathname, isPathProtected);
  }

  /*
   * 4. No tokens
   *
   * Protected → login
   * Public → continue
   */
  if (isPathProtected) {
    return redirectToLogin(request, pathname);
  }

  return handleI18nRouting(request);
}

// Matcher configuration for proxy
export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|images|socket|\\.well-known).*)",
  ],
};
