// Mostra a capa; se não tiver imagem, mostra um quadrado com uma nota musical.
function Capa({ url, alt, className = "" }) {
  if (!url) {
    return (
      <div className={`bg-zinc-700 flex items-center justify-center text-zinc-400 text-3xl ${className}`}>
        ♪
      </div>
    );
  }
  return <img src={url} alt={alt} className={`object-cover ${className}`} />;
}

export default Capa;