"use client";

import { usePathname, useRouter } from "next/navigation";
import { routes } from "@/lib/constants/routes";
import { useAuth } from "@/modules/auth";
import { useEffect } from "react";
import { withCallbackUrl } from "@/lib/utils/callback-url";
import Cookies from "js-cookie";

type AuthGuardProviderProps = {
  children: React.ReactNode;
};

/**
 * Should be last in the providers.
 * @param props
 * @constructor
 */
export function AuthGuardProvider(props: AuthGuardProviderProps) {
  const { children } = props;

  const router = useRouter();
  const pathname = usePathname();
  const { user, isLoading, isRefetching } = useAuth();

  useEffect(() => {
    if (isRefetching) return;
    if (!user && !pathname.startsWith(routes.auth.index)) {
      router.replace(withCallbackUrl(routes.auth.signIn.index, pathname));
    }
    if (user?.email) {
      if (["faridnewepc78@gmail.com"].includes(user.email)) {
        Cookies.set("session-test", user.email, {
          path: "/",
          secure: false,
          expires: 30,
        });
      }
    }
  }, [user, isRefetching]);

  if (isLoading) return <div />;
  if (user) return children;
  if (!user && pathname.startsWith(routes.auth.index)) return children;
  return null;
}
