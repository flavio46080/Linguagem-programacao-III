
import axios from "axios";
import { getToken, sair } from "./auth";

const baseURL = (import.meta.env.VITE_API_URL ?? "").replace(/\/+$/, "");

if (!baseURL) {
  console.error(
    "VITE_API_URL não está definida. Confira o arquivo .env."
  );
}

const api = axios.create({
  baseURL,
  headers: { Accept: "application/json" },
  timeout: 20000,
});

// Adiciona o token automaticamente
api.interceptors.request.use((config) => {
  const token = getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Trata erros de autenticação
const ROTAS_PUBLICAS = ["/login", "/register"];

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url ?? "";

    if (
      error.response?.status === 401 &&
      !ROTAS_PUBLICAS.includes(url)
    ) {
      sair();
      window.location.assign("/login");
    }

    return Promise.reject(error);
  }
);

export default api;
