import UserAvatar from "./UserAvatar";
import { getUsuario } from "../services/auth";

function ProfileBadge() {
  const usuario = getUsuario();

  return (
    <div className="text-center">
      <UserAvatar nome={usuario?.name} tamanho="w-16 h-16 text-2xl" />
      <p className="font-semibold">{usuario?.name ?? "Meu perfil"}</p>
      <p className="text-xs text-zinc-400">{usuario?.email}</p>
    </div>
  );
}

export default ProfileBadge;
