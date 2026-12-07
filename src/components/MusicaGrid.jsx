import CompactCard from "./CompactCard";
import CompactCardSkeleton from "./CompactCardSkeleton";
import AcoesMusica from "./AcoesMusica";
import { usePlayer } from "../contexts/PlayerContext";
import { formatDuration } from "../utils/formatters";

// Grade de cards de músicas, com skeleton, erro e "vazio"
function MusicaGrid({
  musicas,
  carregando,
  erro,
  textoVazio = "Nenhuma música encontrada.",
}) {
  const { musicaAtual, tocando, tocarMusica } = usePlayer();

  if (erro) {
    return (
      <div className="text-center py-20 text-zinc-400">
        <p className="text-lg font-bold">
          Não foi possível carregar as músicas.
        </p>
        <p className="text-sm">
          Verifique se o servidor está online e tente de novo.
        </p>
      </div>
    );
  }

  if (carregando) {
    return (
      <div className="flex gap-5 flex-wrap justify-center mt-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <CompactCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (musicas.length === 0) {
    return <p className="text-zinc-400 text-center py-20">{textoVazio}</p>;
  }

  return (
    <div className="flex gap-5 flex-wrap justify-center mt-6">
      {musicas.map((musica) => {
        const ativa = musicaAtual?.id === musica.id;
        return (
          <CompactCard
            key={musica.id}
            imgUrl={musica.capa}
            titulo={musica.titulo}
            desc={`${musica.artista} • ${formatDuration(musica.duracao)}`}
            extra={ativa ? (tocando ? "▶ Tocando agora" : "⏸ Pausada") : null}
            ativo={ativa}
            onClick={() => tocarMusica(musica, musicas)}
          >
            <AcoesMusica musica={musica} />
          </CompactCard>
        );
      })}
    </div>
  );
}

export default MusicaGrid;
