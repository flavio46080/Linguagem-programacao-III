import api from "./api";

// Converte o formato da API (SongResource do Laravel) para o formato usado no front.
export function normalizar(s) {
  return {
    id: s.id,
    titulo: s.title,
    artista: s.artist_name ?? s.album?.artist?.name ?? "Artista desconhecido",
    capa: s.cover_url ?? s.album?.cover_url ?? null,
    audioUrl: s.audio_url,
    duracao: s.duration_seconds ?? 0,
    explicito: Boolean(s.explicit),
  };
}

// Top músicas do momento (vem do Deezer, via nosso back-end)
export async function getTopMusicas() {
  const response = await api.get("/catalogo/top");
  return response.data.data.map(normalizar);
}

export async function buscarMusicas(termo) {
  const response = await api.get("/catalogo/busca", { params: { q: termo } });
  return response.data.data.map(normalizar);
}