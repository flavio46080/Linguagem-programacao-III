import Button from "./Button";
function PlaylistCard() {
  return (
    <div className="flex flex-wrap justify-center m-1 p-1 gap-6">
      <div className="text-center font-bold m-2 bg-zinc-800 rounded-2xl    py-6 px-6 transition-transform hover:scale-105">
        <img
          className="rounded-2xl m-2 h-80 w-60"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIWklg7PmgqogGBlkFdiKAboaWfjbJDeVPYX0GIfJWNSvIjEJb29RWTrhR&s=10"
          alt="Sza na ponta de um trampolim"
        />
        <h1>Sza</h1>
        <h3>Open Arms</h3>
        <Button>{"Play"}</Button>
      </div>

      <div className="text-center font-bold m-2 bg-zinc-800 rounded-2xl hover:bg-zinc-700 py-6 px-6 transition-transform hover:scale-105">
        <img
          className="rounded-2xl m-2 h-80 w-60 object-cover"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLlUaXhqpOvvxi75fRsZSJ2Qn6te16uG3DGWGa1-ZSmw&s=10"
          alt="Giveon"
        />
        <h1>Giveon</h1>
        <h3>The beach</h3>
        <Button>{"Play"}</Button>
      </div>
      <div className="text-center font-bold m-2 bg-zinc-800 rounded-2xl hover:bg-zinc-700 py-6 px-6 transition-transform hover:scale-105">
        <img
          className="rounded-2xl m-2 h-80 w-60 object-cover"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-MuQJI9F48ljJDikPOBb9W81W3oq3vBu7qEcSt3iR_Q&s"
          alt="Drake"
        />
        <h1>Drake</h1>
        <h3>One Dance</h3>
        <Button>{"Play"}</Button>
      </div>
    </div>
  );
}

export default PlaylistCard;
