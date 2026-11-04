function Button({children, onClick}){
    return(
        <div>
            <button className="bg-green-500 text-white py-3 px-8 rounded-full font-bold hover:bg-green-400 hover:scale-105 transition-transform m-3 " onClick={onClick}>
            {children} 
            </button>
        </div>
    )
}

export default Button;