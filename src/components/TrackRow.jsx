import { IoPlay, IoPause, IoTrashOutline } from "react-icons/io5";
import Capa from "./Capa";
import AcoesMusica from "./AcoesMusica";
import { usePlayer } from "../contexts/PlayerContext";
import { formatDuration } from "../utils/formatters";

// Uma linha de música (usada em playlists e curtidas)
function TrackRow({ musica, lista, indice, aoRemover }) {
  const { musicaAtual, tocando, tocarMusica } = usePlayer();
  const ativa = musicaAtual?.id === musica.id;

  return (
    <div
      onClick={() => tocarMusica(musica, lista)}
      className={`flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer hover:bg-zinc-800 ${ativa ? "bg-zinc-800" : ""}`}
    >
      <span className="w-6 text-center text-zinc-400 text-sm">
        {ativa ? (
          tocando ? <IoPause className="text-green-500 mx-auto" /> : <IoPlay className="text-green-500 mx-auto" />
        ) : (
          indice + 1
        )}
      </span>
      <Capa url={musica.capa} alt={musica.titulo} className="w-10 h-10 rounded" />
      <div className="min-w-0 flex-1">
        <p className={`truncate font-semibold ${ativa ? "text-green-500" : "text-white"}`}>{musica.titulo}</p>
        <p className="truncate text-sm text-zinc-400">{musica.artista}</p>
      </div>
      <AcoesMusica musica={musica} />
      {aoRemover && (
        <button
          type="button"
          aria-label="Remover da playlist"
          onClick={(e) => {
            e.stopPropagation();
            aoRemover(musica);
          }}
          className="text-zinc-400 hover:text-red-500"
        >
          <IoTrashOutline className="text-xl" />
        </button>
      )}
      <span className="hidden sm:block w-12 text-right text-sm text-zinc-400">
        {formatDuration(musica.duracao)}
      </span>
    </div>
  );
}

export default TrackRow;