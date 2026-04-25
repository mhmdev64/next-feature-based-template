"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getProfile,
  signIn,
  signOut,
} from "@/modules/auth/services/auth-service";
import { useRouter } from "next/navigation";
import { useCallbackUrl } from "@/hooks/use-callback-url";
import { deleteSession } from "@/modules/auth";
import { toResultError } from "@/lib/utils/to-result-error";
import {
  getSessionRefreshToken,
  SessionParams,
  setSession,
} from "@/modules/auth/session";
import { routes } from "@/lib/constants/routes";
import { queryClient } from "@/app/providers/react-query-provider";

const AUTH_TAG = "auth";

export function useAuth() {
  const { data: user, ...rest } = useQuery({
    queryKey: [AUTH_TAG],
    queryFn: getProfile,
    staleTime: Infinity,
  });

  const router = useRouter();
  const callbackUrl = useCallbackUrl();

  const signOut = useSignOutMutation();
  const invalidateAuth = useInvalidateAuth();

  const handleSignOut = async () => {
    try {
      await signOut.mutateAsync();
      deleteSession();
      router.refresh();
    } catch (error) {
      const err = toResultError(error);
      // toast.error(err.message);
    }
  };

  const handleSignIn = async (sessionParams: SessionParams) => {
    try {
      setSession(sessionParams);
      await invalidateAuth();
      router.push(callbackUrl || routes.dashboard);
      router.refresh();
    } catch (error) {
      const err = toResultError(error);
      // toast.error(err.message);
    }
  };

  const getRefreshToken = () => {
    return getSessionRefreshToken();
  };

  return {
    user,
    signOut: handleSignOut,
    signIn: handleSignIn,
    getRefreshToken,
    ...rest,
  };
}

export function useSignInMutation() {
  return useMutation({
    mutationFn: signIn,
  });
}

export function useSignOutMutation() {
  return useMutation({
    mutationFn: signOut,
  });
}

export function useInvalidateAuth() {
  const queryClient = useQueryClient();
  return async () => {
    return queryClient.invalidateQueries({ queryKey: [AUTH_TAG] });
  };
}

export function invalidateAuth() {
  return queryClient.setQueryData([AUTH_TAG], null);
}
