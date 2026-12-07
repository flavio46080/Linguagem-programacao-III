import { useState } from "react";
import { Link } from "react-router-dom";
import { IoHeart } from "react-icons/io5";
import { useLibrary } from "../contexts/LibraryContext";
import PlaylistCard from "../components/PlaylistCard";
import CriarPlaylistForm from "../components/CriarPlaylistForm";

function Biblioteca() {
  const { playlists, curtidas, carregando, criarPlaylist, excluirPlaylist } =
    useLibrary();
  const [mostrandoForm, setMostrandoForm] = useState(false);

  async function handleExcluir(playlist) {
    if (window.confirm(`Excluir a playlist "${playlist.nome}"?`)) {
      await excluirPlaylist(playlist.id);
    }
  }

  return (
    <div className="px-6 py-6 space-y-6">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Sua biblioteca</h1>
        <button
          type="button"
          onClick={() => setMostrandoForm(!mostrandoForm)}
          className="rounded-full bg-green-500 text-black font-bold px-4 py-2 hover:bg-green-400"
        >
          {mostrandoForm ? "Fechar" : "+ Nova playlist"}
        </button>
      </div>

      {mostrandoForm && (
        <div className="max-w-md">
          <CriarPlaylistForm
            aoCriar={criarPlaylist}
            aoConcluir={() => setMostrandoForm(false)}
          />
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <Link
          to="/curtidas"
          className="bg-gradient-to-br from-purple-700 to-blue-500 rounded-xl p-4 flex flex-col justify-end min-h-40 hover:scale-105 transition-transform"
        >
          <IoHeart className="text-4xl mb-2" />
          <h3 className="font-bold">Músicas curtidas</h3>
          <p className="text-sm text-white/80">{curtidas.length} músicas</p>
        </Link>

        {carregando &&
          Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="bg-zinc-800 rounded-xl min-h-40 animate-pulse"
            />
          ))}

        {!carregando &&
          playlists.map((playlist) => (
            <PlaylistCard
              key={playlist.id}
              playlist={playlist}
              aoExcluir={handleExcluir}
            />
          ))}
      </div>

      {!carregando && playlists.length === 0 && (
        <p className="text-zinc-400">
          Você ainda não tem playlists. Clique em "+ Nova playlist" para criar a
          primeira.
        </p>
      )}
    </div>
  );
}

export default Biblioteca;
