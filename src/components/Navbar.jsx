export default function Navbar() {
  return (
    <nav className="w-full bg-[#DC0A2D] shadow-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex flex-col">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-red-100">
              Pokedex
            </span>
            <span className="text-lg font-bold tracking-wide text-white">
              Pokémon & Digimon
            </span>
          </div>
        </div>
        <div className="hidden items-center gap-3 text-sm font-medium text-red-100 sm:flex">
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-wide">
            React + Tailwind
          </span>
          <span className="rounded-full bg-black/20 px-3 py-1 text-xs uppercase tracking-wide">
            API Node.js / Express
          </span>
        </div>
      </div>
    </nav>
  );
}

