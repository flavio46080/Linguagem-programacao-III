import Capa from "./Capa";

function CompactCard({ titulo, desc, imgUrl, extra, onClick, ativo, children }) {
  return (
    <div
      onClick={onClick}
      className={`text-center font-bold m-2 bg-zinc-800 rounded-2xl py-6 transition-transform hover:scale-105 flex flex-col justify-center items-center w-78 ml-6 ${onClick ? "cursor-pointer" : ""} ${ativo ? "ring-2 ring-green-500" : ""}`}
    >
      <Capa url={imgUrl} alt={titulo} className="rounded-2xl m-2 h-80 w-60" />
      <div className="flex flex-col gap-2 m-3 max-w-60">
        <h3 className="truncate">{titulo}</h3>
        <p className="truncate">{desc}</p>
        {extra && <p className="text-sm text-zinc-400 font-normal">{extra}</p>}
      </div>
      {children}
    </div>
  );
}

export default CompactCard;