import Cookies from "js-cookie";
import { getNewSessionToken } from "@/modules/auth/services/auth-service";

const sessionAccessTokenKey = "session";
export const sessionRefreshTokenKey = "session-refresh-token";

export type SessionParams = {
  accessToken: string;
  accessTokenExpiresIn: Date;
  refreshToken: string;
  refreshTokenExpiresIn: Date;
};

export function setSession(params: SessionParams) {
  const {
    accessToken,
    accessTokenExpiresIn,
    refreshToken,
    refreshTokenExpiresIn,
  } = params;

  Cookies.set(sessionAccessTokenKey, accessToken, {
    secure: true,
    sameSite: "lax",
    path: "/",
    expires: accessTokenExpiresIn,
  });

  Cookies.set(sessionRefreshTokenKey, refreshToken, {
    secure: true,
    sameSite: "lax",
    path: "/",
    expires: refreshTokenExpiresIn,
  });
}

export function getSessionAccessToken() {
  return Cookies.get(sessionAccessTokenKey);
}

export function getSessionRefreshToken() {
  return Cookies.get(sessionRefreshTokenKey);
}

export function deleteSession() {
  Cookies.remove(sessionAccessTokenKey);
  Cookies.remove(sessionRefreshTokenKey);
}

export async function revalidateSession(): Promise<SessionParams> {
  const refreshToken = getSessionRefreshToken();
  if (!refreshToken) throw new Error("Missing refresh token");

  const { data } = await getNewSessionToken(refreshToken);

  const sessionParams = {
    accessToken: data.access_token,
    accessTokenExpiresIn: new Date(data.access_token_expires_in),
    refreshToken: data.refresh_token,
    refreshTokenExpiresIn: new Date(data.refresh_token_expires_in),
  };

  setSession(sessionParams);

  return sessionParams;
}
