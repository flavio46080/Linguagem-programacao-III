function Greeting({ nome }) {
  const hora = new Date().getHours();
  const saudacao = hora < 12 ? "Bom dia" : hora < 18 ? "Boa tarde" : "Boa noite";

  return (
    <div>
      <h1 className="text-4xl text-center m-5 font-bold">
        {saudacao} <span className="text-green-500 font-bold">{nome} !</span>
      </h1>
    </div>
  );
}

export default Greeting;