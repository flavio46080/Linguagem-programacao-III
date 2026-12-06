import { useEffect, useRef, useState } from "react";
import { FaPlay, FaPause } from "react-icons/fa";
import { IoIosAddCircleOutline } from "react-icons/io";
import { IoPlaySkipBackSharp, IoPlaySkipForward } from "react-icons/io5";
import { VscDebugRestart } from "react-icons/vsc";
import { FaShuffle } from "react-icons/fa6";
import { toast } from "react-toastify";
import { usePlayer } from "../contexts/PlayerContext";

export default function Player() {
  const audioRef = useRef(null);
  const { musicaAtual, tocando, setTocando } = usePlayer();
  const [progresso, setProgresso] = useState(0);
  const [curtindo, setCurtindo] = useState(false);

  // Sempre que a música ou o estado "tocando" muda, controla o <audio>
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !musicaAtual) return;

    if (tocando) {
      audio.play().catch(() => {
        setTocando(false);
        toast.error("Não foi possível tocar esta música");
      });
    } else {
      audio.pause();
    }
  }, [musicaAtual, tocando, setTocando]);

  function atualizarProgresso() {
    const audio = audioRef.current;
    if (audio?.duration) setProgresso((audio.currentTime / audio.duration) * 100);
  }

  function curtiu() {
    setCurtindo(!curtindo);
    if (!curtindo) {
      toast.success("Música adicionada às curtidas!");
    } else {
      toast.info("Música removida das curtidas");
    }
  }

  return (
    <footer className="h-25 bg-black border-t border-zinc-800 px-4 py-3 flex items-center justify-between fixed bottom-0 left-0 right-0 z-10">
      <audio
        ref={audioRef}
        src={musicaAtual?.audioUrl}
        onTimeUpdate={atualizarProgresso}
        onEnded={() => setTocando(false)}
      />

      <div className="flex items-center gap-3 w-1/3">
        {musicaAtual && (
          <img className="rounded w-14 h-14 object-cover" src={musicaAtual.capa} alt={musicaAtual.titulo} />
        )}
        <div className="flex flex-col min-w-0">
          <strong className="text-white truncate">
            {musicaAtual ? musicaAtual.titulo : "Nenhuma música tocando"}
          </strong>
          <span className="text-zinc-400 text-sm truncate">{musicaAtual?.artista}</span>
        </div>
        <button
          onClick={curtiu}
          className={`${curtindo ? "bg-green-600" : "bg-zinc-500"} hidden md:block text-white rounded-full hover:scale-105 transition-transform m-3`}
        >
          <IoIosAddCircleOutline className="text-2xl" />
        </button>
      </div>

      <div className="flex flex-col items-center">
        <div className="flex justify-center items-center gap-3">
          <button className="hidden md:block"><FaShuffle className="text-2xl m-1 text-zinc-400" /></button>
          <button className="hidden md:block"><IoPlaySkipBackSharp className="text-2xl m-1 text-zinc-400" /></button>
          <button
            onClick={() => musicaAtual && setTocando(!tocando)}
            disabled={!musicaAtual}
            className="bg-green-500 text-white p-3 rounded-full hover:bg-green-600 hover:scale-105 transition-transform m-3 disabled:opacity-40"
          >
            {tocando ? <FaPause /> : <FaPlay />}
          </button>
          <button className="hidden md:block"><IoPlaySkipForward className="text-2xl m-1 text-zinc-400" /></button>
          <button className="hidden md:block"><VscDebugRestart className="text-2xl m-1 text-zinc-400" /></button>
        </div>
        <div className="w-40 md:w-96 h-1 bg-zinc-600 rounded-full mt-2 mb-3">
          <div className="h-full bg-white rounded-full" style={{ width: `${progresso}%` }} />
        </div>
      </div>

      <div className="hidden md:flex items-center justify-end w-1/3">
        <div className="w-24 h-1 bg-zinc-600 rounded-full">
          <div className="w-1/2 h-full bg-white rounded-full"></div>
        </div>
      </div>
    </footer>
  );
}