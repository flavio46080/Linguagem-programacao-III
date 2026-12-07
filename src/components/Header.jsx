import { useState } from "react";
import { NavLink, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import UserAvatar from "./UserAvatar";
import api from "../services/api";
import { getUsuario, sair } from "../services/auth";

const linksMobile = [
  { to: "/", label: "Início" },
  { to: "/buscar", label: "Buscar" },
  { to: "/biblioteca", label: "Biblioteca" },
  { to: "/curtidas", label: "Curtidas" },
];

function Header() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [termo, setTermo] = useState(params.get("q") ?? "");
  const usuario = getUsuario();

  function handleBuscar(e) {
    e.preventDefault();
    if (termo.trim().length < 2) {
      toast.info("Digite pelo menos 2 letras para buscar");
      return;
    }
    navigate(`/buscar?q=${encodeURIComponent(termo.trim())}`);
  }

  async function handleSair() {
    try {
      await api.post("/logout"); // invalida o token no servidor
    } catch {
      // se o token já era inválido, seguimos para a saída local
    } finally {
      sair(); // apaga token e usuário do LocalStorage
      toast.info("Você saiu da conta");
      navigate("/login");
    }
  }

  return (
    <div className="sticky top-0 z-10 bg-zinc-900 w-full">
      <div className="flex gap-3 justify-between items-center">
        <div className="flex m-2 items-center gap-2 md:hidden">
          <UserAvatar nome={usuario?.name} tamanho="w-10 h-10" />
        </div>

        <form onSubmit={handleBuscar} className="flex-1 flex justify-center items-center">
          <input
            className="bg-zinc-800 text-white rounded-full px-4 py-2 w-full max-w-96 m-1"
            type="search"
            placeholder="O que você quer ouvir?"
            value={termo}
            onChange={(e) => setTermo(e.target.value)}
          />
        </form>

        <div className="flex gap-4 m-1 px-1">
          <button
            onClick={handleSair}
            className="rounded bg-green-500 p-2 text-white font-bold hover:bg-green-400 hover:scale-105 transition-transform"
          >
            Sair
          </button>
        </div>
      </div>

      <nav className="flex justify-around md:hidden border-t border-zinc-800 text-sm font-semibold">
        {linksMobile.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end
            className={({ isActive }) => `py-2 ${isActive ? "text-green-500" : "text-zinc-400"}`}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

export default Header;