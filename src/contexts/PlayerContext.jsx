import { createContext, useContext, useState } from "react";

const PlayerContext = createContext();

export function PlayerProvider({ children }) {
    const [musicaAtual, setMusicaAtual] = useState(null);
    const [tocando, setTocando] = useState(false);

    function tocarMusica(musica) {
        if (musicaAtual?.id === musica.id) {
            setTocando((anterior) => !anterior);
        } else {
            setMusicaAtual(musica); // música nova: troca e toca
            setTocando(true);
        }
    }

    return (
        <PlayerContext.Provider value={{ musicaAtual, tocando, setTocando, tocarMusica }}>
            {children}
        </PlayerContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePlayer() {
    return useContext(PlayerContext);
}