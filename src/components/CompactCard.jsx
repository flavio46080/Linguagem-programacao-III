function CompactCard({ titulo, desc, imgUrl, extra, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`text-center font-bold m-2 bg-zinc-800 rounded-2xl py-6 transition-transform hover:scale-105 flex flex-col justify-center items-center w-78 ml-6 ${onClick ? "cursor-pointer" : ""}`}
    >
      <img className="rounded-2xl m-2 h-80 w-60 object-cover" src={imgUrl} alt={titulo} />
      <div className="flex flex-col gap-2 m-3">
        <h3>{titulo}</h3>
        <p>{desc}</p>
        {extra && <p className="text-sm text-zinc-400 font-normal">{extra}</p>}
      </div>
    </div>
  );
}

export default CompactCard;