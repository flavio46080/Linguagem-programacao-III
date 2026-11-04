function Badge({ count }) {
    return (
        <div>
            <div className="flex gap-2 items-center bg-zinc-800 px-3 py-1 hover:bg-zinc-700 transition-transform hover:scale-105 rounded">
                <p className="font-bold  ">Notificações</p>
                <div className="h-8 w-8 rounded-full font-bold p-3 m-1 bg-red-700 flex justify-center items-center">
                    {count}
                </div>
            </div>

        </div>
    )
}

export default Badge;