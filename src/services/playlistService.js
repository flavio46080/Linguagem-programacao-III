import api from "./api";
import { normalizar } from "./musicaService";

function normalizarPlaylist(p) {
  return {
    id: p.id,
    nome: p.name,
    genero: p.genre,
    descricao: p.description,
    total: p.songs_count ?? p.songs?.length ?? 0,
    criadaEm: p.created_at,
    musicas: p.songs ? p.songs.map(normalizar) : [],
  };
}

export async function getPlaylists() {
  const response = await api.get("/playlists");
  return response.data.data.map(normalizarPlaylist);
}

export async function getPlaylist(id) {
  const response = await api.get(`/playlists/${id}`);
  return normalizarPlaylist(response.data.data);
}

export async function criarPlaylist({ nome, descricao }) {
  const response = await api.post("/playlists", { name: nome, description: descricao || null });
  return normalizarPlaylist(response.data.data);
}

export async function excluirPlaylist(id) {
  await api.delete(`/playlists/${id}`);
}

export async function adicionarMusica(playlistId, songId) {
  await api.post(`/playlists/${playlistId}/songs`, { song_id: songId });
}

export async function removerMusica(playlistId, songId) {
  await api.delete(`/playlists/${playlistId}/songs/${songId}`);
}