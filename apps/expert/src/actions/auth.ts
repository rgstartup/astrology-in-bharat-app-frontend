"use server";

import { cookies } from "next/headers";
import type { IExpert } from "@repo/lib";
import { ApiError, type Result } from "@repo/safe-fetch";
import apiV2 from "@/api/apiV2";
import { serverAPI } from "@/actions/server-api";
import { API_ROUTES } from "@/utils/api.routes";

export async function expertLogoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete("accessToken");
  cookieStore.delete("refreshToken");
  return { success: true };
}

export async function expertForgotPasswordAction(
  email: string,
  origin: string,
) {
  const result = await apiV2.post<void>("/auth/forgot/password", {
    email,
    origin,
  });

  if (!result.ok) {
    return { error: result.error?.message || "Failed to send reset link" };
  }

  return { success: true, message: "Password reset link sent successfully" };
}

export async function expertResetPasswordAction(
  password: string,
  token: string,
) {
  const result = await apiV2.post<void>(`/auth/reset/password?token=${token}`, {
    password,
  });

  if (!result.ok) {
    return { error: result.error?.message || "Failed to reset password" };
  }

  return { success: true, message: "Password reset successful" };
}

export async function getSocketTokenAction(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get("accessToken")?.value || null;
}

export async function getMeAction(): Promise<Result<IExpert>> {
  const cookieStore = await cookies();
  const token = cookieStore.get("accessToken")?.value;
  if (!token) {
    return {
      ok: false,
      error: new ApiError({
        status: 401,
        message: "Unauthorized",
      }),
    };
  }

  return serverAPI.get<IExpert>(API_ROUTES.ACCOUNT.ROOT);
}
