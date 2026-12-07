import { IoClose } from "react-icons/io5";
import { useLibrary } from "../contexts/LibraryContext";
import CriarPlaylistForm from "./CriarPlaylistForm";

// Janela "Adicionar à playlist". Aparece quando musicaParaAdicionar existe.
function AddToPlaylistModal() {
  const {
    musicaParaAdicionar,
    fecharAdicionar,
    playlists,
    adicionarNaPlaylist,
    criarPlaylist,
  } = useLibrary();

  if (!musicaParaAdicionar) return null;

  async function escolher(playlist) {
    const ok = await adicionarNaPlaylist(playlist, musicaParaAdicionar);
    if (ok) fecharAdicionar();
  }

  // cria a playlist e já coloca a música nela
  async function criarEAdicionar(dados) {
    const nova = await criarPlaylist(dados);
    await adicionarNaPlaylist(nova, musicaParaAdicionar);
    return nova;
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center px-4"
      onClick={fecharAdicionar}
    >
      <div
        className="w-full max-w-md max-h-[85vh] overflow-y-auto bg-zinc-900 rounded-xl p-5 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-lg font-bold">Adicionar à playlist</h2>
            <p className="text-sm text-zinc-400 truncate">
              {musicaParaAdicionar.titulo}
            </p>
          </div>
          <button
            type="button"
            aria-label="Fechar"
            onClick={fecharAdicionar}
            className="text-zinc-400 hover:text-white"
          >
            <IoClose className="text-2xl" />
          </button>
        </div>

        {playlists.length > 0 && (
          <ul className="space-y-1">
            {playlists.map((playlist) => (
              <li key={playlist.id}>
                <button
                  type="button"
                  onClick={() => escolher(playlist)}
                  className="w-full flex justify-between items-center px-3 py-2 rounded-md hover:bg-zinc-800 text-left"
                >
                  <span className="truncate font-semibold">
                    {playlist.nome}
                  </span>
                  <span className="text-sm text-zinc-400 shrink-0 ml-3">
                    {playlist.total} músicas
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        <div>
          <p className="text-sm text-zinc-400 mb-2">
            {playlists.length > 0
              ? "Ou crie uma nova:"
              : "Você ainda não tem playlists. Crie a primeira:"}
          </p>
          <CriarPlaylistForm
            aoCriar={criarEAdicionar}
            aoConcluir={fecharAdicionar}
          />
        </div>
      </div>
    </div>
  );
}

export default AddToPlaylistModal;
