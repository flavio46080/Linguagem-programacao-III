function Input({ label, ...props }) {
    return (
        <label className="block text-left">
            <span className="text-sm text-zinc-300">{label}</span>
            <input
                {...props}
                className="mt-1 w-full rounded-md bg-zinc-800 px-3 py-2 text-white outline-none focus:ring-2 focus:ring-green-500"
            />
        </label>
    );
}

export default Input;