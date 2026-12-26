import axios from 'axios';

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    (import.meta.env.DEV ? 'http://localhost:5000/api' : '/api'),
  withCredentials: true,
  timeout: 60000,
});

let refreshPromise = null;

api.interceptors.response.use(
  (r) => r,
  async (error) => {
    const original = error.config;

    if (
      error.response?.status === 401 &&
      !original._retry &&
      !original.url?.includes('/auth/')
    ) {
      original._retry = true;

      try {
        // ek saath kai requests fail hon to refresh sirf ek baar chalega
        if (!refreshPromise) {
          refreshPromise = axios
            .post(
              `${api.defaults.baseURL}/auth/refresh`,
              {},
              { withCredentials: true, timeout: 60000 }
            )
            .finally(() => {
              refreshPromise = null;
            });
        }

        await refreshPromise;
        return api(original);
      } catch {
        return Promise.reject(error);
      }
    }

    return Promise.reject(error);
  }
);

export default api;