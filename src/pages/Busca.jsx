import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import MusicaGrid from "../components/MusicaGrid";
import { buscarMusicas } from "../services/musicaService";
import { mensagemDeErro } from "../utils/erros";

function Busca() {
  const [params] = useSearchParams();
  const q = params.get("q")?.trim() ?? "";
  const buscaValida = q.length >= 2;

  // guarda o resultado JUNTO com o termo a que ele pertence
  const [resultado, setResultado] = useState({ q: null, musicas: [], erro: false });
  const carregando = buscaValida && resultado.q !== q;
  const dessaBusca = resultado.q === q;

  useEffect(() => {
    if (!buscaValida) return;
    let ativo = true;

    async function buscar() {
      let musicas = [];
      let erro = false;

      try {
        musicas = await buscarMusicas(q);
      } catch (error) {
        erro = true;
        toast.error(mensagemDeErro(error, "Não foi possível buscar agora."));
      } finally {
        if (ativo) setResultado({ q, musicas, erro });
      }
    }

    buscar();
    return () => {
      ativo = false;
    };
  }, [q, buscaValida]);

  if (!buscaValida) {
    return (
      <p className="text-zinc-400 text-center py-24 px-4">
        Digite o que você quer ouvir na barra de busca lá em cima (mínimo 2 letras).
      </p>
    );
  }

  return (
    <>
      <h2 className="text-2xl font-bold px-6 mt-6">Resultados para "{q}"</h2>
      <MusicaGrid
        musicas={dessaBusca ? resultado.musicas : []}
        carregando={carregando}
        erro={dessaBusca && resultado.erro}
        textoVazio="Nenhuma música encontrada. Tente outro nome."
      />
    </>
  );
}

export default Busca;