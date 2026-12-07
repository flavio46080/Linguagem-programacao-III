// Círculo com a inicial do nome do usuário
function UserAvatar({ nome, tamanho = "w-12 h-12" }) {
  const inicial = (nome ?? "?").trim().charAt(0).toUpperCase() || "?";

  return (
    <div className="flex justify-center items-center m-2">
      <div className={`${tamanho} rounded-full bg-green-600 text-white font-bold flex items-center justify-center`}>
        {inicial}
      </div>
    </div>
  );
}

export default UserAvatar;