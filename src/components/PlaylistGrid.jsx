import PlaylistCard from "./PlaylistCard";
function PlaylistGrid() {
    return (
        <div className="flex flex-wrap justify-center gap-6 m-6">
            <PlaylistCard />
            <PlaylistCard />
            <PlaylistCard />
            <PlaylistCard />
        </div>
    )
}

export default PlaylistGrid;