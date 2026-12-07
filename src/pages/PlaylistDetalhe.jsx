import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { IoPlay } from "react-icons/io5";
import TrackList from "../components/TrackList";
import { usePlayer } from "../contexts/PlayerContext";
import { useLibrary } from "../contexts/LibraryContext";
import { getPlaylist, removerMusica } from "../services/playlistService";
import { mensagemDeErro } from "../utils/erros";
import { formatDate } from "../utils/formatters";

function PlaylistDetalhe() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tocarMusica } = usePlayer();
  const { excluirPlaylist, carregarPlaylists } = useLibrary();

  // guarda a playlist JUNTO com o id a que ela pertence
  const [estado, setEstado] = useState({
    id: null,
    playlist: null,
    erro: false,
  });
  const carregando = estado.id !== id;
  const playlist = estado.playlist;

  useEffect(() => {
    let ativo = true;

    async function carregar() {
      let dados = null;
      let erro = false;

      try {
        dados = await getPlaylist(id);
      } catch (error) {
        erro = true;
        toast.error(
          mensagemDeErro(error, "Não foi possível abrir a playlist."),
        );
      } finally {
        if (ativo) setEstado({ id, playlist: dados, erro });
      }
    }

    carregar();
    return () => {
      ativo = false;
    };
  }, [id]);

  async function handleRemover(musica) {
    try {
      await removerMusica(id, musica.id);
      setEstado((atual) => ({
        ...atual,
        playlist: {
          ...atual.playlist,
          musicas: atual.playlist.musicas.filter((m) => m.id !== musica.id),
          total: atual.playlist.total - 1,
        },
      }));
      carregarPlaylists(); // atualiza o contador na biblioteca
      toast.info("Música removida da playlist");
    } catch (error) {
      toast.error(mensagemDeErro(error, "Não foi possível remover a música."));
    }
  }

  async function handleExcluir() {
    if (!window.confirm(`Excluir a playlist "${playlist.nome}"?`)) return;
    const ok = await excluirPlaylist(Number(id));
    if (ok) navigate("/biblioteca");
  }

  if (!carregando && (estado.erro || !playlist)) {
    return (
      <div className="text-center py-24 text-zinc-400 space-y-3">
        <p className="text-lg font-bold">Playlist não encontrada.</p>
        <Link to="/biblioteca" className="text-green-500 hover:underline">
          Voltar para a biblioteca
        </Link>
      </div>
    );
  }

  return (
    <div className="py-6">
      <div className="px-6 mb-6 flex flex-col gap-2">
        {carregando ? (
          <div className="h-10 w-64 bg-zinc-800 rounded animate-pulse" />
        ) : (
          <>
            <h1 className="text-4xl font-bold">{playlist.nome}</h1>
            {playlist.descricao && (
              <p className="text-zinc-400">{playlist.descricao}</p>
            )}
            <p className="text-sm text-zinc-500">
              {playlist.total} {playlist.total === 1 ? "música" : "músicas"} •
              criada em {formatDate(playlist.criadaEm)}
            </p>
            <div className="flex gap-3 mt-2">
              <button
                type="button"
                disabled={playlist.musicas.length === 0}
                onClick={() =>
                  tocarMusica(playlist.musicas[0], playlist.musicas)
                }
                className="flex items-center gap-2 rounded-full bg-green-500 text-black font-bold px-5 py-2 hover:bg-green-400 disabled:opacity-40"
              >
                <IoPlay /> Tocar
              </button>
              <button
                type="button"
                onClick={handleExcluir}
                className="rounded-full border border-zinc-600 px-5 py-2 text-zinc-300 hover:border-red-500 hover:text-red-500"
              >
                Excluir playlist
              </button>
            </div>
          </>
        )}
      </div>

      <TrackList
        musicas={playlist?.musicas ?? []}
        carregando={carregando}
        textoVazio="Playlist vazia. Use o botão + em qualquer música para adicionar aqui."
        aoRemover={handleRemover}
      />
    </div>
  );
}

export default PlaylistDetalhe;
