import apiV2 from "@/api/apiV2";
import { ApiError, type EnvelopeResult } from "@repo/safe-fetch";

export interface UpdatePortfolioPayload {
  gallery?: string[];
  videos?: string[];
  video?: string;
}

export interface UploadedMediaResponse {
  url?: string;
  fileUrl?: string;
  path?: string;
}

export const MAX_VIDEO_SIZE_MB = 50;
export const MAX_VIDEO_SIZE_BYTES = MAX_VIDEO_SIZE_MB * 1024 * 1024;

export function updatePortfolioApi(
  payload: UpdatePortfolioPayload,
): Promise<EnvelopeResult<Record<string, unknown>>> {
  return apiV2.patch<Record<string, unknown>>(
    "/expert/account/portfolio",
    payload,
  );
}

export function uploadPortfolioImageApi(
  file: File,
): Promise<EnvelopeResult<UploadedMediaResponse>> {
  const formData = new FormData();
  formData.append("file", file);
  return apiV2.post<UploadedMediaResponse>("/expert/account/upload", formData);
}

/**
 * Uploads video files directly to the backend to bypass serverless body limits,
 * normalized as an `EnvelopeResult`.
 */
export async function uploadPortfolioVideoApi(
  file: File,
): Promise<EnvelopeResult<UploadedMediaResponse>> {
  if (file.size > MAX_VIDEO_SIZE_BYTES) {
    const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
    return {
      ok: false,
      data: null,
      error: new ApiError(
        413,
        `File too large (${sizeMB}MB). Maximum allowed size is ${MAX_VIDEO_SIZE_MB}MB.`,
      ),
      meta: undefined,
    };
  }

  try {
    const tokenRes = await fetch("/api/get-upload-token", {
      credentials: "include",
    });
    if (!tokenRes.ok) {
      return {
        ok: false,
        data: null,
        error: new ApiError(401, "Session expired. Please login again."),
        meta: undefined,
      };
    }
    const { token } = (await tokenRes.json()) as { token: string };

    const backendUrl = (
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:6543/api/v1"
    ).replace(/\/+$/, "");

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch(`${backendUrl}/expert/account/upload`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const json = (await res.json().catch(() => ({}))) as {
      data?: UploadedMediaResponse;
      message?: string;
      error?: { message?: string };
      meta?: EnvelopeResult<UploadedMediaResponse>["meta"];
    };

    if (!res.ok) {
      const msg =
        json?.error?.message ||
        json?.message ||
        (res.status === 413
          ? `File too large. Max ${MAX_VIDEO_SIZE_MB}MB allowed.`
          : "Upload failed");
      return {
        ok: false,
        data: null,
        error: new ApiError(res.status, msg),
        meta: json?.meta,
      };
    }

    const payload = (json?.data ?? json) as UploadedMediaResponse;
    return {
      ok: true,
      data: payload,
      meta: json?.meta ?? { timestamp: new Date().toISOString() },
    };
  } catch (err) {
    return {
      ok: false,
      data: null,
      error: new ApiError(
        0,
        err instanceof Error ? err.message : "Network error during upload",
      ),
      meta: undefined,
    };
  }
}
