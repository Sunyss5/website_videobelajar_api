import axios from "axios";

const baseURL = import.meta.env.VITE_API_BASE_URL;

if (!baseURL) {
  console.warn("[apiClient] VITE_API_BASE_URL belum diatur di file .env!");
}

const apiClient = axios.create({
  baseURL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request Interceptor: berjalan sebelum request dikirim ke server
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("auth_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (import.meta.env.DEV) {
      console.info(
        `[API Request] ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`,
      );
    }

    return config; // Wajib dikembalikan agar request tetap dilanjutkan
  },
  (error) => Promise.reject(error),
);

// Response Interceptor: berjalan setelah server merespons
apiClient.interceptors.response.use(
  (response) => {
    if (import.meta.env.DEV) {
      console.info(
        `[API Response] ${response.status} ${response.config.url}`,
      );
    }
    return response;
  },
  (error) => {
    let friendlyMessage = "Terjadi kesalahan saat menghubungi server.";

    if (error.response) {
      const status = error.response.status;
      if (status === 404) {
        friendlyMessage = "Data yang diminta tidak ditemukan (404).";
      } else if (status >= 500) {
        friendlyMessage =
          "Server sedang bermasalah. Silakan coba lagi nanti.";
      } else {
        friendlyMessage = `Permintaan gagal (Error ${status}).`;
      }
    } else if (error.code === "ECONNABORTED") {
      friendlyMessage = "Koneksi timeout. Periksa jaringan internet kamu.";
    } else if (error.request) {
      friendlyMessage =
        "Tidak dapat terhubung ke server. Periksa koneksi internet kamu.";
    }

    error.friendlyMessage = friendlyMessage;

    if (import.meta.env.DEV) {
      console.error("[API Error]", friendlyMessage, error);
    }

    return Promise.reject(error); // Wajib reject agar catch() di caller tetap jalan
  },
);

export default apiClient;