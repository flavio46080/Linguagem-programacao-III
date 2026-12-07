import { Link } from "react-router-dom";
import { IoMusicalNotes, IoTrashOutline } from "react-icons/io5";
import { formatDate } from "../utils/formatters";

function PlaylistCard({ playlist, aoExcluir }) {
  return (
    <div className="relative bg-zinc-800 hover:bg-zinc-700 transition-colors rounded-xl p-4">
      <Link to={`/playlists/${playlist.id}`} className="block">
        <div className="aspect-square rounded-lg bg-gradient-to-br from-green-600 to-zinc-800 flex items-center justify-center mb-3">
          <IoMusicalNotes className="text-5xl text-white/80" />
        </div>
        <h3 className="font-bold truncate">{playlist.nome}</h3>
        <p className="text-sm text-zinc-400">
          {playlist.total} {playlist.total === 1 ? "música" : "músicas"}
        </p>
        {playlist.criadaEm && (
          <p className="text-xs text-zinc-500">
            Criada em {formatDate(playlist.criadaEm)}
          </p>
        )}
      </Link>
      <button
        type="button"
        aria-label={`Excluir playlist ${playlist.nome}`}
        onClick={() => aoExcluir(playlist)}
        className="absolute top-2 right-2 p-2 rounded-full bg-black/60 text-zinc-300 hover:text-red-500"
      >
        <IoTrashOutline />
      </button>
    </div>
  );
}

export default PlaylistCard;
