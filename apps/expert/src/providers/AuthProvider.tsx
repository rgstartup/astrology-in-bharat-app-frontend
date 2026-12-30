"use client";

import React, { Suspense, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import type { IExpert } from "@repo/lib";
import { useRouter, usePathname } from "@/i18n/navigation";
import { useAuthStore } from "@/store/auth.store";

export interface IAuthProviderProps {
  /**
   * Pre-fetched expert data from server layout to seed global auth state without client fetch.
   */
  initialUser?: IExpert | null;
  children?: React.ReactNode;
}

function AuthProviderLogic({
  initialUser,
}: {
  initialUser?: IExpert | null;
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const init = useAuthStore((state) => state.init);
  const reset = useAuthStore((state) => state.reset);
  const setInitialUser = useAuthStore((state) => state.setInitialUser);

  const didSyncInitialRef = useRef(false);
  const lastNavPathRef = useRef<string | null>(null);

  const isLogout =
    searchParams.get("logout") === "1" || searchParams.get("_logout") === "1";

  // Sync server-seeded user inside effect to avoid setState-during-render
  useEffect(() => {
    if (initialUser !== undefined) {
      setInitialUser(initialUser);
    }
  }, [initialUser, setInitialUser]);

  useEffect(() => {
    if (isLogout) {
      reset();
      router.replace(pathname);
      return;
    }

    // Revalidate once per navigation: skip StrictMode double-effect and
    // same-path re-runs.
    if (lastNavPathRef.current === pathname) return;
    lastNavPathRef.current = pathname;

    // Server layout already validated the session and seeded initialUser for
    // this mount — skip the redundant client fetch.
    if (initialUser !== undefined && !didSyncInitialRef.current) {
      didSyncInitialRef.current = true;
      return;
    }

    init(true);
  }, [isLogout, pathname, router, reset, init, initialUser]);

  return null;
}

export function AuthProvider({ initialUser, children }: IAuthProviderProps) {
  return (
    <>
      <Suspense fallback={null}>
        <AuthProviderLogic initialUser={initialUser} />
      </Suspense>
      {children}
    </>
  );
}

export default AuthProvider;
