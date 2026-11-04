import Badge from "./Badge";
import UserAvatar from "./UserAvatar";
import { toast } from "react-toastify";

function Header() {
  function entrar() {
    toast.success("Login realizado com sucesso!");
   }
    function inscrever() {
  toast.error("Ocorreu um erro ao se inscrever!");
  }
  return (
    <div className="sticky top-0 z-10 bg-zinc-900 w-full">

      <div className="flex gap-3 justify-between">
        <div className="w-1/6 ">
          <div className="flex m-2 items-center gap-2">
            <UserAvatar imgUrl={"https://i.pinimg.com/236x/7a/a7/6d/7aa76d1c44e9332d8d8543c63833bc5d.jpg"} />
            <p>Meu perfil</p>
          </div>
        </div>
        <div className="flex justify-center items-center">
          <input className="bg-zinc-800 text-white rounded-full px-4 py-2 w-96 m-1" type="text" />
        </div>
        <div className="flex justify-center items-center ">

          <div className="flex justify-center items-center">
            <Badge count={5} />
          </div>

          <div className="flex gap-4 m-1 px-1 ">
            <button  onClick={inscrever} className="rounded bg-green-500 p-2 text-white font-bold hover:bg-green-400 hover:scale-105 transition-transform">
              <p>Inscrever-se</p>
            </button>
            <button
              onClick={entrar}
              className="rounded bg-green-500 p-2 text-white font-bold hover:bg-green-400 hover:scale-105 transition-transform"
            >
              <p> Entrar</p>
            </button>
          </div>
        </div>

      </div>
    </div>

  )
}

export default Header;

