import api from "./api";
import { normalizar } from "./musicaService";

export async function getCurtidas() {
  const response = await api.get("/curtidas");
  return response.data.data.map(normalizar);
}

export async function curtir(songId) {
  await api.post(`/curtidas/${songId}`);
}

export async function descurtir(songId) {
  await api.delete(`/curtidas/${songId}`);
}