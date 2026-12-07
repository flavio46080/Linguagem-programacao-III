import { Outlet } from "react-router-dom";
import { LibraryProvider } from "../contexts/LibraryContext";
import Sidebar from "./Sidebar";
import Header from "./Header";
import Player from "./Player";
import AddToPlaylistModal from "./AddToPlaylistModal";

// Moldura de todas as páginas logadas. O Player fica AQUI (fora do <Outlet />),
// por isso a música não para quando você troca de página.
function AppLayout() {
  return (
    <LibraryProvider>
      <div className="h-screen bg-black text-white flex flex-col">
        <div className="flex flex-1 min-h-0">
          <div className="hidden md:flex md:flex-col bg-black gap-6 w-1/5">
            <Sidebar />
          </div>

          <main className="flex-1 bg-zinc-900 overflow-y-auto pb-28">
            <Header />
            <Outlet />
          </main>
        </div>

        <Player />
        <AddToPlaylistModal />
      </div>
    </LibraryProvider>
  );
}

export default AppLayout;
