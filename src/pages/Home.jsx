import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Player from "../components/Player";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Greeting from "../components/Greeting";
import CompactCard from "../components/CompactCard";
import CompactCardSkeleton from "../components/CompactCardSkeleton";
import { getMusicas } from "../services/musicaService";
import { getUsuario } from "../services/auth";
import { usePlayer } from "../contexts/PlayerContext";
import { formatDuration, formatDate } from "../utils/formatters";

const generos = ["Trap", "Pop", "Rap", "R&B", "Samba"];

function Home() {
    const [musicas, setMusicas] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState(false);
    const { tocarMusica } = usePlayer();
    const usuario = getUsuario();

    useEffect(() => {
        async function carregar() {
            try {
                setMusicas(await getMusicas());
            } catch {
                setErro(true);
                toast.error("Não foi possível carregar as músicas");
            } finally {
                setCarregando(false);
            }
        }
        carregar();
    }, []); // [] = roda uma vez (evita um loop infinito)

    return (
        <div className="h-screen bg-black text-white flex flex-col">
            <div className="flex flex-1 min-h-0 text-white">
                <div className="hidden md:flex md:flex-col bg-black gap-6 w-1/5">
                    <Sidebar />
                </div>

                <main className="flex-1 bg-zinc-900 overflow-y-auto pb-28">
                    <Header />
                    <Greeting nome={usuario?.name ?? "visitante"} />

                    <div className="flex gap-3 flex-wrap px-4 mt-8 mb-4 justify-center items-center text-center">
                        {generos.map((genero) => (
                            <span
                                key={genero}
                                className="bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-semibold px-4 py-1.5 rounded-full cursor-pointer transition-colors"
                            >
                                {genero}
                            </span>
                        ))}
                    </div>

                    {erro ? (
                        <div className="text-center py-20 text-zinc-400">
                            <p className="text-lg font-bold">Não foi possível carregar as músicas.</p>
                            <p className="text-sm">Verifique se o servidor está online.</p>
                        </div>
                    ) : (
                        <div className="flex gap-5 flex-wrap justify-center mt-6">
                            {carregando &&
                                Array.from({ length: 6 }).map((_, i) => <CompactCardSkeleton key={i} />)}

                            {!carregando && musicas.length === 0 && (
                                <p className="text-zinc-400 py-20">Nenhuma música cadastrada ainda.</p>
                            )}

                            {musicas.map((musica) => (
                                <CompactCard
                                    key={musica.id}
                                    imgUrl={musica.capa}
                                    titulo={musica.titulo}
                                    desc={`${musica.artista} • ${formatDuration(musica.duracao)}`}
                                    extra={musica.criadoEm ? `Adicionada em ${formatDate(musica.criadoEm)}` : null}
                                    onClick={() => tocarMusica(musica)}
                                />
                            ))}
                        </div>
                    )}
                </main>
            </div>

            <Player />
        </div>
    );
}

export default Home;