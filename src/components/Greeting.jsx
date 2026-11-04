function Greeting({nome}){
    return(
        <div>
            <h1 className="text-4xl text-center m-5 font-bold">
            Boa tarde <span className="text-green-500  font-bold">{nome} !</span>
            </h1>
        </div>
    )
}

export default Greeting;