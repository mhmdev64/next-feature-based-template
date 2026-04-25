import axios from "axios";
import { config } from "@/lib/config";
import { routes } from "@/lib/constants/routes";
import {
  deleteSession,
  invalidateAuth,
  revalidateSession,
} from "@/modules/auth";
import { getSessionAccessToken } from "@/modules/auth/session";

const httpClient = axios.create({
  baseURL: config.BASE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

httpClient.interceptors.request.use(async function (config) {
  const accessToken = getSessionAccessToken();

  if (accessToken) config.headers.set("Authorization", `Bearer ${accessToken}`);
  config.headers.set("Accept-Language", "fr");

  return config;
});

let isRefreshing = false;

let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}> = [];

const processQueue = (error: unknown, token: string | null) => {
  failedQueue.forEach((request) => {
    if (error) {
      request.reject(error);
    } else if (token) {
      request.resolve(token);
    }
  });
  failedQueue = [];
};

httpClient.interceptors.response.use(
  function onFulfilled(response) {
    return response;
  },
  async function onRejected(error) {
    const originalRequest = error.config;

    // if Unauthorized and not already retried
    if (
      !originalRequest.url.startsWith(routes.auth.index) &&
      error.response?.status === 401 &&
      !originalRequest._retry &&
      typeof window !== "undefined"
    ) {
      if (isRefreshing) {
        // Wait until refresh is done
        return new Promise<string>((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = "Bearer " + token;
            return httpClient(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const { accessToken } = await revalidateSession();

        httpClient.defaults.headers.Authorization = "Bearer " + accessToken;
        processQueue(null, accessToken);

        return httpClient(originalRequest);
      } catch (error) {
        deleteSession();
        await invalidateAuth();
        processQueue(error, null);
        return Promise.reject(error);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  },
);

export { httpClient };
