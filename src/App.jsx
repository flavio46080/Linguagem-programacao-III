// import PlaylistGrid from "./components/PlaylistGrid";
import Player from "./components/Player";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Greeting from "./components/Greeting";
import Genero from "./Data/GeneroApi.js";
import CompactCard from "./components/CompactCard";
// import PlaylistCard from "./components/PlaylistCard";
import MockData from "./Data/MockData.js";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function App() {
  const generos = ["Trap", "Pop", "Rap", "R&B", "Samba"];
  return (
    <div className="h-screen bg-black text-white flex flex-col">
      <div className="flex flex-1 min-h-0 text-white ">
        <div className="hidden md:flex md:flex-col bg-black gap-6 w-1/5">
          <Sidebar />
        </div>
        <main className="flex-1  bg-zinc-900  overflow-y-auto">
          <Header />
          <Greeting nome={"Flávio Arthur"} />
          {/* <PlaylistGrid />  */}
          <div className="flex gap-3 flex-wrap  px-4 mt-8 mb-4  justify-center items-center  text-center">
            {generos.map((genero) => (
              <span
                key={genero}
                className="bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-semibold px-4 py-1.5 rounded-full cursor-pointer transition-colors sm:flex-col"
              >
                {genero}
              </span>
            ))}
          </div>
          <div className="flex gap-5 flex-wrap justify-center mt-6">
            {Genero.map((item) => (
              <CompactCard
                key={item.id}
                imgUrl={item.imgUrl}
                titulo={item.titulo}
                desc={item.Desc}
              />
            ))}
            {MockData.map((item) => (
              <CompactCard
                key={item.id}
                imgUrl={item.coverUrl}
                titulo={item.title}
                desc={item.description}
              />
            ))}

            {MockData
              .filter((item) => item.type === "podcast")
              .map((item) => (
                <CompactCard
                  key={item.id}
                  imgUrl={item.coverUrl}
                  titulo={item.title}
                  desc={item.description}
                />
              ))}
          </div>
        </main>
      </div>
      <ToastContainer  position="bottom-right" autoClose={2000} theme="dark" />
      <Player />
    </div>
  );
}
export default App;
