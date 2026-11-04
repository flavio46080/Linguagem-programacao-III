import { useState } from "react"; // 1. Corrigida a importação
//import Button from "./Button";
import { FaPlay } from "react-icons/fa";
import { FaPause } from "react-icons/fa";
import { IoIosAddCircleOutline } from "react-icons/io";
import { IoPlaySkipBackSharp } from "react-icons/io5";
import { IoPlaySkipForward } from "react-icons/io5";
import { VscDebugRestart } from "react-icons/vsc";
import { FaShuffle } from "react-icons/fa6";
import { toast } from "react-toastify";


export default function Player() {
  const [tocando, setTocando] = useState(false);

  function handlePlay() {
    setTocando(!tocando);
  }
  const [curtindo, setCurtindo] = useState(false);
  function curtiu() {
    setCurtindo(!curtindo);
    if (!curtindo) {
    toast.success("Música adicionada às curtidas!");
  } else {
    toast.info("Música removida das curtidas");
  }
  }
  return (
    <>
      <footer className="h-25 bg-black border-t border-zinc-800 px-4 py-3 flex items-center justify-between fixed bottom-0 left-0 right-0 z-10">
        <div className="flex items-center gap-3 w-1/3">
          <div className="m-3 flex">
            <img
              className="rounded w-14 h-14 object-cover"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-MuQJI9F48ljJDikPOBb9W81W3oq3vBu7qEcSt3iR_Q&s"
              alt="capa do album do bradockdan"
            />

          </div>
          <div className="flex flex-col">
            <strong className="text-white">One Dance</strong>
            <span className="text-zinc-400 text-sm">Drake</span>
          </div>
          <div>
            <button
              onClick={curtiu}
              className={`${curtindo ? "bg-green-600 text-white rounded-full font-bold hover:bg-zinc-400 hover:scale-105 transition-transform m-3" : "bg-zinc-500 text-white rounded-full font-bold hover:bg-green-600 hover:scale-105 transition-transform m-3"}`}
            >
              <IoIosAddCircleOutline className="text-2xl" />
            </button>
          </div>

        </div>
        <div className="flex flex-col">
          <div className="flex-1 flex justify-center items-center gap-3">
            <button><FaShuffle className="text-2xl m-1 text-zinc-400" /></button>
            <button><IoPlaySkipBackSharp className="text-2xl m-1 text-zinc-400" /></button>
            <button
              onClick={handlePlay}
              className={`${tocando ? "bg-zinc-500 text-white p-3 rounded-full font-bold hover:bg-zinc-400 hover:scale-105 transition-transform m-3" : "bg-green-500 text-white rounded-full font-bold hover:bg-green-600 p-3 hover:scale-105 transition-transform m-3"}`}
            >
              {tocando ? <FaPlay /> : <FaPause />}
            </button>
            <button><IoPlaySkipForward className="text-2xl m-1 text-zinc-400" /></button>
            <button><VscDebugRestart className="text-2xl m-1 text-zinc-400" /></button>
          </div>
          <div className="w-96 h-1 bg-zinc-600 rounded-full mt-2 mb-3">
            <div className="w-4/5 h-full bg-white rounded-full"></div>
          </div>
        </div>

        <div className="flex items-center justify-end w-1/3">
          <div className="w-24 h-1 bg-zinc-600 rounded-full">
            <div className="w-1/2 h-full bg-white rounded-full"></div>
          </div>
        </div>
      </footer>
    </>
  );
}
