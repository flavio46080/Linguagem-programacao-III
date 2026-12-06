import api from "./api";

function normalizar(m) {
    return {
        id: m.id,
        titulo: m.titulo ?? m.title ?? m.nome,
        artista: m.artista ?? m.artist ?? "Artista desconhecido",
        capa: m.capa ?? m.capa_url ?? m.imagem ?? m.cover_url,
        audioUrl: m.audio_url ?? m.url ?? m.arquivo ?? m.audio,
        duracao: m.duracao ?? m.duration ?? 0,
        criadoEm: m.created_at,
    };
}

export async function getMusicas() {
    const response = await api.get("/musicas");
    const lista = response.data.data ?? response.data;
    return lista.map(normalizar);
}