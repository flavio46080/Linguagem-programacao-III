import { useEffect, useRef, useState } from "react";
import {
  IoPlay,
  IoPause,
  IoPlaySkipBack,
  IoPlaySkipForward,
  IoShuffle,
  IoRepeat,
  IoVolumeHigh,
} from "react-icons/io5";
import { toast } from "react-toastify";
import Capa from "./Capa";
import AcoesMusica from "./AcoesMusica";
import { usePlayer } from "../contexts/PlayerContext";
import { formatDuration } from "../utils/formatters";

export default function Player() {
  const audioRef = useRef(null);
  const {
    musicaAtual,
    tocando,
    setTocando,
    fila,
    indice,
    aleatorio,
    setAleatorio,
    repetir,
    setRepetir,
    proxima,
    anterior,
  } = usePlayer();

  const [tempo, setTempo] = useState(0);
  const [duracao, setDuracao] = useState(0);
  const [volume, setVolume] = useState(0.8);

  // Sempre que a música ou o "tocando" muda, controla o <audio>
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !musicaAtual) return;

    if (tocando) {
      audio.play().catch((error) => {
        if (error.name === "AbortError") return; // trocou de música no meio: normal
        setTocando(false);
        toast.error("Não foi possível tocar esta música.");
      });
    } else {
      audio.pause();
    }
  }, [musicaAtual, tocando, setTocando]);

  function aoTerminar() {
    const audio = audioRef.current;
    // fila de 1 música com "repetir" ligado: recomeça a mesma
    if (repetir && fila.length <= 1 && audio) {
      audio.currentTime = 0;
      audio.play();
      return;
    }
    proxima();
  }

  function voltar() {
    const audio = audioRef.current;
    // depois de 3s (ou na primeira da fila) o botão volta ao início da música
    if (audio && (audio.currentTime > 3 || indice <= 0)) {
      audio.currentTime = 0;
      return;
    }
    anterior();
  }

  function buscarNaBarra(e) {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    const area = e.currentTarget.getBoundingClientRect();
    audio.currentTime = ((e.clientX - area.left) / area.width) * audio.duration;
  }

  function mudarVolume(e) {
    const novo = Number(e.target.value);
    setVolume(novo);
    if (audioRef.current) audioRef.current.volume = novo;
  }

  const progresso = duracao ? (tempo / duracao) * 100 : 0;

  return (
    <footer className="h-25 bg-black border-t border-zinc-800 px-4 py-3 flex items-center justify-between fixed bottom-0 left-0 right-0 z-10">
      <audio
        ref={audioRef}
        src={musicaAtual?.audioUrl ?? undefined}
        onLoadStart={() => {
          setTempo(0);
          setDuracao(0);
        }}
        onLoadedMetadata={(e) => {
          e.currentTarget.volume = volume;
          setDuracao(e.currentTarget.duration);
        }}
        onTimeUpdate={(e) => setTempo(e.currentTarget.currentTime)}
        onEnded={aoTerminar}
        onError={() => {
          if (!musicaAtual) return;
          setTocando(false);
          toast.error("Não foi possível carregar o áudio desta música.");
        }}
      />

      <div className="flex items-center gap-3 w-1/3 min-w-0">
        {musicaAtual && (
          <Capa
            url={musicaAtual.capa}
            alt={musicaAtual.titulo}
            className="rounded w-14 h-14 shrink-0"
          />
        )}
        <div className="flex flex-col min-w-0">
          <strong className="text-white truncate">
            {musicaAtual ? musicaAtual.titulo : "Nenhuma música tocando"}
          </strong>
          <span className="text-zinc-400 text-sm truncate">
            {musicaAtual?.artista}
          </span>
        </div>
        {musicaAtual && (
          <div className="hidden md:block ml-2">
            <AcoesMusica musica={musicaAtual} />
          </div>
        )}
      </div>

      <div className="flex flex-col items-center">
        <div className="flex justify-center items-center gap-3">
          <button
            type="button"
            aria-label="Modo aleatório"
            onClick={() => setAleatorio(!aleatorio)}
            className={`hidden md:block ${aleatorio ? "text-green-500" : "text-zinc-400 hover:text-white"}`}
          >
            <IoShuffle className="text-2xl" />
          </button>
          <button
            type="button"
            aria-label="Música anterior"
            onClick={voltar}
            disabled={!musicaAtual}
            className="text-zinc-400 hover:text-white disabled:opacity-40"
          >
            <IoPlaySkipBack className="text-2xl" />
          </button>
          <button
            type="button"
            aria-label={tocando ? "Pausar" : "Tocar"}
            onClick={() => musicaAtual && setTocando(!tocando)}
            disabled={!musicaAtual}
            className="bg-green-500 text-white p-3 rounded-full hover:bg-green-600 hover:scale-105 transition-transform m-2 disabled:opacity-40"
          >
            {tocando ? (
              <IoPause className="text-xl" />
            ) : (
              <IoPlay className="text-xl" />
            )}
          </button>
          <button
            type="button"
            aria-label="Próxima música"
            onClick={proxima}
            disabled={!musicaAtual}
            className="text-zinc-400 hover:text-white disabled:opacity-40"
          >
            <IoPlaySkipForward className="text-2xl" />
          </button>
          <button
            type="button"
            aria-label="Repetir"
            onClick={() => setRepetir(!repetir)}
            className={`hidden md:block ${repetir ? "text-green-500" : "text-zinc-400 hover:text-white"}`}
          >
            <IoRepeat className="text-2xl" />
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs text-zinc-400">
          <span className="w-10 text-right">{formatDuration(tempo)}</span>
          <div
            onClick={buscarNaBarra}
            className="w-32 md:w-96 h-1 bg-zinc-600 rounded-full cursor-pointer"
          >
            <div
              className="h-full bg-white rounded-full"
              style={{ width: `${progresso}%` }}
            />
          </div>
          <span className="w-10">{formatDuration(duracao)}</span>
        </div>
      </div>

      <div className="hidden md:flex items-center justify-end gap-2 w-1/3 text-zinc-400">
        <IoVolumeHigh className="text-xl" />
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          onChange={mudarVolume}
          aria-label="Volume"
          className="w-24 accent-green-500"
        />
      </div>
    </footer>
  );
}
