import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import * as playlistService from "../services/playlistService";
import * as curtidaService from "../services/curtidaService";
import { mensagemDeErro } from "../utils/erros";

const LibraryContext = createContext();

// Guarda a "biblioteca" do usuário (curtidas e playlists) para qualquer tela usar.
export function LibraryProvider({ children }) {
  const [curtidas, setCurtidas] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [musicaParaAdicionar, setMusicaParaAdicionar] = useState(null); // abre o modal

  const carregarPlaylists = useCallback(async () => {
    try {
      setPlaylists(await playlistService.getPlaylists());
    } catch (error) {
      toast.error(mensagemDeErro(error, "Não foi possível carregar suas playlists."));
    }
  }, []);

  useEffect(() => {
    async function carregar() {
      try {
        const [listaPlaylists, listaCurtidas] = await Promise.all([
          playlistService.getPlaylists(),
          curtidaService.getCurtidas(),
        ]);
        setPlaylists(listaPlaylists);
        setCurtidas(listaCurtidas);
      } catch (error) {
        toast.error(mensagemDeErro(error, "Não foi possível carregar sua biblioteca."));
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, []);

  function isCurtida(id) {
    return curtidas.some((m) => m.id === id);
  }

  // Atualiza a tela na hora e confirma com a API (se falhar, desfaz)
  async function alternarCurtida(musica) {
    const jaCurtida = isCurtida(musica.id);

    setCurtidas((atual) =>
      jaCurtida ? atual.filter((m) => m.id !== musica.id) : [musica, ...atual],
    );

    try {
      if (jaCurtida) {
        await curtidaService.descurtir(musica.id);
        toast.info("Removida das curtidas");
      } else {
        await curtidaService.curtir(musica.id);
        toast.success("Adicionada às curtidas!");
      }
    } catch (error) {
      setCurtidas((atual) =>
        jaCurtida ? [musica, ...atual] : atual.filter((m) => m.id !== musica.id),
      );
      toast.error(mensagemDeErro(error, "Não foi possível atualizar a curtida."));
    }
  }

  // Quem chama (o formulário) trata o erro e o loading
  async function criarPlaylist(dados) {
    const nova = await playlistService.criarPlaylist(dados);
    setPlaylists((atual) => [nova, ...atual]);
    return nova;
  }

  async function excluirPlaylist(id) {
    try {
      await playlistService.excluirPlaylist(id);
      setPlaylists((atual) => atual.filter((p) => p.id !== id));
      toast.success("Playlist removida");
      return true;
    } catch (error) {
      toast.error(mensagemDeErro(error, "Não foi possível remover a playlist."));
      return false;
    }
  }

  async function adicionarNaPlaylist(playlist, musica) {
    try {
      await playlistService.adicionarMusica(playlist.id, musica.id);
      toast.success(`Adicionada em "${playlist.nome}"`);
      await carregarPlaylists(); // atualiza o contador de músicas
      return true;
    } catch (error) {
      toast.error(mensagemDeErro(error, "Não foi possível adicionar à playlist."));
      return false;
    }
  }

  return (
    <LibraryContext.Provider
      value={{
        curtidas,
        playlists,
        carregando,
        isCurtida,
        alternarCurtida,
        criarPlaylist,
        excluirPlaylist,
        adicionarNaPlaylist,
        carregarPlaylists,
        musicaParaAdicionar,
        abrirAdicionar: setMusicaParaAdicionar,
        fecharAdicionar: () => setMusicaParaAdicionar(null),
      }}
    >
      {children}
    </LibraryContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLibrary() {
  return useContext(LibraryContext);
}