function CompactCard({titulo, desc, imgUrl}){
    return(
        
            <div className="text-center font-bold m-2 bg-zinc-800 rounded-2xl py-6 transition-transform hover:scale-105 flex flex-col justify-center items-center w-78 ml-6" >
            <img className="rounded-2xl m-2 h-80 w-60" src={imgUrl} alt={desc} />
            <div className="flex flex-col gap-6 m-3">
        <h3>{titulo}</h3>
            <p>{desc}</p>
            </div>
            
        </div>
    )
}

export default CompactCard;<div>

</div>