import { IoPlay } from "react-icons/io5";
import TrackList from "../components/TrackList";
import { useLibrary } from "../contexts/LibraryContext";
import { usePlayer } from "../contexts/PlayerContext";

function Curtidas() {
  const { curtidas, carregando } = useLibrary();
  const { tocarMusica } = usePlayer();

  return (
    <div className="py-6">
      <div className="px-6 mb-6">
        <h1 className="text-4xl font-bold">Músicas curtidas</h1>
        <p className="text-sm text-zinc-500">{curtidas.length} músicas</p>
        <button
          type="button"
          disabled={curtidas.length === 0}
          onClick={() => tocarMusica(curtidas[0], curtidas)}
          className="flex items-center gap-2 mt-3 rounded-full bg-green-500 text-black font-bold px-5 py-2 hover:bg-green-400 disabled:opacity-40"
        >
          <IoPlay /> Tocar
        </button>
      </div>

      <TrackList
        musicas={curtidas}
        carregando={carregando}
        textoVazio="Você ainda não curtiu nada. Toque no coração de uma música para salvar aqui."
      />
    </div>
  );
}

export default Curtidas;
