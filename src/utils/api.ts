import axios from "axios";

const baseURL = process.env.NEXT_PUBLIC_API_URL + "/api";

const api = axios.create({
  baseURL,
  withCredentials: true,
});

const refreshClient = axios.create({
  baseURL,
  withCredentials: true,
});

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;

    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;

      console.log("401 received, trying refresh...");

      try {
        const refreshRes = await refreshClient.post("/auth/refresh");
        console.log("REFRESH RESPONSE:", refreshRes.data);

        return api(original);
      } catch (err) {
        console.error("REFRESH FAILED:", err);
        return Promise.reject(err);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
