import { createContext, useContext, useState } from "react";

const PlayerContext = createContext();

export function PlayerProvider({ children }) {
  const [fila, setFila] = useState([]); // lista de músicas que está tocando
  const [indice, setIndice] = useState(-1); // posição da música atual na fila
  const [tocando, setTocando] = useState(false);
  const [aleatorio, setAleatorio] = useState(false);
  const [repetir, setRepetir] = useState(false);

  const musicaAtual = fila[indice] ?? null;

  // Clicou em uma música: toca ela e usa a lista de onde ela veio como fila
  function tocarMusica(musica, lista = [musica]) {
    if (musicaAtual?.id === musica.id) {
      setTocando((anterior) => !anterior); // mesma música: play/pause
      return;
    }
    const novaFila = lista.some((m) => m.id === musica.id) ? lista : [musica];
    setFila(novaFila);
    setIndice(novaFila.findIndex((m) => m.id === musica.id));
    setTocando(true);
  }

  function proxima() {
    if (fila.length === 0) return;

    if (aleatorio && fila.length > 1) {
      let sorteado = indice;
      while (sorteado === indice) {
        sorteado = Math.floor(Math.random() * fila.length);
      }
      setIndice(sorteado);
      setTocando(true);
    } else if (indice < fila.length - 1) {
      setIndice(indice + 1);
      setTocando(true);
    } else if (repetir) {
      setIndice(0);
      setTocando(true);
    } else {
      setTocando(false); // acabou a fila
    }
  }

  function anterior() {
    if (indice > 0) {
      setIndice(indice - 1);
      setTocando(true);
    }
  }

  return (
    <PlayerContext.Provider
      value={{
        fila,
        indice,
        musicaAtual,
        tocando,
        setTocando,
        aleatorio,
        setAleatorio,
        repetir,
        setRepetir,
        tocarMusica,
        proxima,
        anterior,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePlayer() {
  return useContext(PlayerContext);
}