import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Greeting from "../components/Greeting";
import MusicaGrid from "../components/MusicaGrid";
import { getTopMusicas, buscarMusicas } from "../services/musicaService";
import { getUsuario } from "../services/auth";
import { mensagemDeErro } from "../utils/erros";

const generos = ["Trap", "Pop", "Rap", "R&B", "Samba"];

function Home() {
  const [genero, setGenero] = useState(null); // null = "Em alta"
  const [musicas, setMusicas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const usuario = getUsuario();

  // Roda na primeira vez e SÓ de novo quando o gênero muda ([genero])
  useEffect(() => {
    let ativo = true; // evita atualizar a tela com uma resposta antiga

    async function carregar() {
      try {
        const lista = genero
          ? await buscarMusicas(genero)
          : await getTopMusicas();
        if (ativo) {
          setMusicas(lista);
          setErro(false);
        }
      } catch (error) {
        if (ativo) {
          setErro(true);
          toast.error(
            mensagemDeErro(error, "Não foi possível carregar as músicas."),
          );
        }
      } finally {
        if (ativo) setCarregando(false);
      }
    }

    carregar();
    return () => {
      ativo = false;
    };
  }, [genero]);

  function escolherGenero(nome) {
    setCarregando(true); // mostra o skeleton na hora do clique
    setGenero(nome === genero ? null : nome); // clicar de novo volta para "Em alta"
  }

  return (
    <>
      <Greeting nome={usuario?.name ?? "visitante"} />

      <div className="flex gap-3 flex-wrap px-4 mt-6 mb-2 justify-center items-center text-center">
        {generos.map((nome) => (
          <button
            key={nome}
            type="button"
            onClick={() => escolherGenero(nome)}
            className={`text-sm font-semibold px-4 py-1.5 rounded-full transition-colors ${
              genero === nome
                ? "bg-green-500 text-black"
                : "bg-zinc-800 hover:bg-zinc-700 text-white"
            }`}
          >
            {nome}
          </button>
        ))}
      </div>

      <h2 className="text-2xl font-bold px-6 mt-6">
        {genero ? `Resultados: ${genero}` : "Em alta agora"}
      </h2>

      <MusicaGrid musicas={musicas} carregando={carregando} erro={erro} />
    </>
  );
}

export default Home;
