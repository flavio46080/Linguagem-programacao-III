function CompactCardSkeleton() {
    return (
        <div className="m-2 bg-zinc-800 rounded-2xl py-6 flex flex-col items-center w-78 ml-6 animate-pulse">
            <div className="rounded-2xl m-2 h-80 w-60 bg-zinc-700" />
            <div className="flex flex-col items-center gap-3 m-3 w-full">
                <div className="h-4 w-32 bg-zinc-700 rounded" />
                <div className="h-3 w-24 bg-zinc-700 rounded" />
            </div>
        </div>
    );
}

export default CompactCardSkeleton;