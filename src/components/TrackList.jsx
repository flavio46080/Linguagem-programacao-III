import TrackRow from "./TrackRow";

// Lista de linhas, com skeleton e "vazio"
function TrackList({ musicas, carregando, textoVazio, aoRemover }) {
  if (carregando) {
    return (
      <div className="space-y-2 px-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3 px-3 py-2 animate-pulse">
            <div className="w-10 h-10 rounded bg-zinc-700" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-1/3 bg-zinc-700 rounded" />
              <div className="h-3 w-1/4 bg-zinc-800 rounded" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (musicas.length === 0) {
    return <p className="text-zinc-400 text-center py-16">{textoVazio}</p>;
  }

  return (
    <div className="px-2">
      {musicas.map((musica, i) => (
        <TrackRow key={musica.id} musica={musica} lista={musicas} indice={i} aoRemover={aoRemover} />
      ))}
    </div>
  );
}

export default TrackList;