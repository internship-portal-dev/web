import axios from 'axios';
import { w as writable, p as public_env, g as get } from './shared-server-Ff-6P71p.js';
import './index2-DuiqWd8C.js';
import './state.svelte-BvvPi095.js';

const apiErrorMessStore = writable(null);
const AT = writable(null);
const isLoading = writable(false);
const apiSuccessFalse = writable("");
const apiSuccessTrue = writable("");
function invalidateAll() {
  {
    throw new Error("Cannot call invalidateAll() on the server");
  }
}
let invalidationPromise = null;
const clientAPI = axios.create({
  baseURL: public_env.PUBLIC_VITE_BASE_URL_API,
  headers: { "Content-Type": "application/json" },
  withCredentials: true
});
clientAPI.interceptors.request.use(
  (request) => {
    isLoading.set(true);
    const token = get(AT);
    if (token) {
      request.headers.Authorization = `Bearer ${token}`;
    }
    return request;
  },
  (error) => {
    isLoading.set(false);
    return Promise.reject(error);
  }
);
clientAPI.interceptors.response.use(
  (response) => {
    isLoading.set(false);
    return response;
  },
  async (error) => {
    isLoading.set(false);
    if (error?.response?.status === 401 && error?.config) {
      const originalRequest = error.config;
      if (!originalRequest._retry) {
        originalRequest._retry = true;
        if (!invalidationPromise) {
          invalidationPromise = invalidateAll().finally(() => {
            invalidationPromise = null;
          });
        }
        await invalidationPromise;
        const refreshedToken = get(AT);
        if (refreshedToken) {
          originalRequest.headers.Authorization = `Bearer ${refreshedToken}`;
          return clientAPI(originalRequest);
        }
      }
    }
    let message = "";
    if (!error.response && !error.request) message = "Vui lòng kiểm tra kết nối mạng!";
    else if (error.response && error.response.status >= 500 && error.response.status < 600 || !error.response && error.request)
      message = "5xx có lỗi xảy ra, vui lòng liên hệ quản trị viên!";
    else if (error.response && error.response.status >= 400 && error.response.status < 500)
      message = "4xx có lỗi xảy ra, vui lòng liên hệ quản trị viên!";
    apiErrorMessStore.set({ mess: message, time: Date.now() });
    return Promise.reject(message || error);
  }
);

export { apiErrorMessStore as a, apiSuccessTrue as b, apiSuccessFalse as c };
//# sourceMappingURL=hooks.client-B2lSNiBG.js.map
