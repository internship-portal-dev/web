import axios from 'axios';
import https from 'https';
import { apiErrorMessStore, AT, isLoading } from "$lib";
import { get } from 'svelte/store';
import { invalidateAll } from "$app/navigation";
import { env } from "$env/dynamic/public";

const isServer = typeof window === 'undefined';
let invalidationPromise: Promise<void> | null = null;

export const baseCallAPI = axios.create({
  baseURL: env.PUBLIC_VITE_BASE_URL_API,
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
  ...(isServer && {
    httpsAgent: new https.Agent({
      rejectUnauthorized: false
    })
  })
});

baseCallAPI.interceptors.request.use(
  (request) => {
    if (!isServer) isLoading.set(true);
    const token = get(AT);
    if (token) request.headers.Authorization = `Bearer ${token}`;
    return request;
  },
  (error) => {
    return Promise.reject(error);
  }
);

baseCallAPI.interceptors.response.use(
  (response) => {
    if (!isServer) isLoading.set(false);
    return response;
  },
  async (error) => {
    if (!isServer) isLoading.set(false);
    if (!isServer && error?.response?.status === 401 && error?.config) {
      const originalRequest = error.config as any;
      if (!originalRequest._retry) {
        originalRequest._retry = true;
        if (!invalidationPromise) {
          invalidationPromise = invalidateAll().finally(() => {
            invalidationPromise = null;
          });
        }
        await invalidationPromise;
        const refreshedToken = get(AT);
        originalRequest.headers.Authorization = `Bearer ${refreshedToken}`;
        return baseCallAPI(originalRequest);
      }
    }

    let message: string = "";

    if (!error.response && !error.request) message = "vui lòng kiểm tra kết nối mạng!";
    else if (error.response && error.response.status >= 500 && error.response.status < 600 || !error.response && error.request) message = "5xx có lỗi xảy ra, vui lòng liên hệ quản trị viên!";
    else if (error.response && error.response.status >= 400 && error.response.status < 500) message = "4xx có lỗi xảy ra, vui lòng liên hệ quản trị viên!";
   
    if (!isServer){
      apiErrorMessStore.set({ mess: message, time: Date.now() })
      return Promise.reject(message || error)
    }
    else {
      return {
        data: {
          success: false,
          message: message || "vui lòng liên hệ quản trị viên!",
          data: null
        },

      }
    }
  }
)
