"use client";

import { createContext, ReactNode, useContext, useState } from "react";
import { useEvent } from "@/hooks/use-event";

/**
 * Auth context is used for share state between sign in flows
 */

type AuthDataState = {
  username?: string;
  resendTime?: Date;
};

const AuthDataContext = createContext<AuthDataState | null>(null);

type AuthDataActions = {
  setUsername: (username: string) => void;
  setResendTime: (otpExpiresAt: Date) => void;
};

const AuthActionsContext = createContext<AuthDataActions | null>(null);

export function useAuthData() {
  const context = useContext(AuthDataContext);
  if (!context) {
    const err = new Error("useAuthData is missing parent AuthProvider");
    if (Error.captureStackTrace) Error.captureStackTrace(err, useAuthData);
    throw err;
  }
  return context;
}

export function useAuthActions() {
  const context = useContext(AuthActionsContext);
  if (!context) {
    const err = new Error("useAuthActions is missing parent AuthProvider");
    if (Error.captureStackTrace) Error.captureStackTrace(err, useAuthActions);
    throw err;
  }
  return context;
}

type AuthContextProviderProps = {
  children: ReactNode;
};

export function AuthDataProvider(props: AuthContextProviderProps) {
  const { children } = props;

  const [state, setState] = useState<AuthDataState>({});

  const setUsername = useEvent((username: string) => {
    setState((prevState) => ({
      ...prevState,
      username,
    }));
  });

  const setResendTime = useEvent((resendTime: Date) => {
    setState((prevState) => ({
      ...prevState,
      resendTime,
    }));
  });

  return (
    <AuthDataContext.Provider value={state}>
      <AuthActionsContext.Provider
        value={{
          setUsername,
          setResendTime,
        }}
      >
        {children}
      </AuthActionsContext.Provider>
    </AuthDataContext.Provider>
  );
}
