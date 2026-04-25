import { Result } from "@/types/result";
import {
  LoginParams,
  AuthSignInOutput,
  AuthVerifyOutput,
  User,
} from "@/modules/auth/types";
import { httpClient } from "@/lib/http-client";
import { config } from "@/lib/config";
import axios from "axios";
import Cookies from "js-cookie";
import { authSignInOutputSchema } from "@/modules/auth/schema";

export async function getProfile() {
  const response = await httpClient.get("/user/profile");
  return new User(response.data.data);
}

export async function getNewSessionToken(
  refreshToken: string,
): Promise<Result<AuthVerifyOutput>> {
  const url = config.BASE_API_URL + "/auth/refresh-token";
  const response = await axios.post(url, {
    refresh_token: refreshToken,
    email: Cookies.get("session-test"),
  });
  return response?.data;
}

export async function signIn(params: LoginParams): Promise<AuthSignInOutput> {
  const response = await httpClient.post("/auth/sign-in", params);
  const result = response?.data as Result<AuthSignInOutput>;
  return authSignInOutputSchema.parse(result.data);
}

export async function signOut(): Promise<Result<null>> {
  const response = await httpClient.post("/auth/sign-out");
  return response?.data;
}
