import { IoHeart, IoHeartOutline, IoAddCircleOutline } from "react-icons/io5";
import { useLibrary } from "../contexts/LibraryContext";

// Botões "curtir" e "adicionar à playlist" (usados no card, na linha e no player)
function AcoesMusica({ musica }) {
  const { isCurtida, alternarCurtida, abrirAdicionar } = useLibrary();
  const curtida = isCurtida(musica.id);

  return (
    // stopPropagation: clicar no botão não deve disparar o "tocar" do card
    <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
      <button
        type="button"
        aria-label={curtida ? "Remover das curtidas" : "Curtir"}
        onClick={() => alternarCurtida(musica)}
        className={curtida ? "text-green-500" : "text-zinc-400 hover:text-white"}
      >
        {curtida ? <IoHeart className="text-2xl" /> : <IoHeartOutline className="text-2xl" />}
      </button>
      <button
        type="button"
        aria-label="Adicionar à playlist"
        onClick={() => abrirAdicionar(musica)}
        className="text-zinc-400 hover:text-white"
      >
        <IoAddCircleOutline className="text-2xl" />
      </button>
    </div>
  );
}

export default AcoesMusica;