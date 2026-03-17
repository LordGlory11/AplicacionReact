export default function Modal({
  isOpen,
  mode = "create",
  categoria = "pokemon",
  initialData = { id: "", nombre: "", nivel: "", tipo: "" },
  onClose,
  onSubmit,
}) {
  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const payload = {
      id: formData.get("id") ? Number(formData.get("id")) : undefined,
      nombre: formData.get("nombre"),
      nivel: categoria === "digimon" ? formData.get("nivel") : undefined,
      tipo: formData.get("tipo"),
    };
    onSubmit(payload);
  };

  const titulo =
    mode === "edit"
      ? `Editar ${categoria === "pokemon" ? "Pokémon" : "Digimon"}`
      : `Agregar ${categoria === "pokemon" ? "Pokémon" : "Digimon"}`;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-3xl bg-slate-900/95 p-6 shadow-2xl ring-1 ring-red-500/40">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-lg font-bold text-slate-50">{titulo}</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-slate-800 px-2 py-1 text-xs font-semibold uppercase tracking-wide text-slate-200 hover:bg-slate-700"
          >
            Cerrar
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="id"
              className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-300"
            >
              ID
            </label>
            <input
              id="id"
              name="id"
              type="number"
              defaultValue={initialData.id}
              className="w-full rounded-xl border border-slate-600 bg-slate-950/70 px-3 py-2 text-sm text-slate-50 outline-none ring-1 ring-transparent transition focus:border-red-400 focus:ring-red-500/70"
              placeholder="Se genera automáticamente si lo dejas vacío"
            />
          </div>
          <div>
            <label
              htmlFor="nombre"
              className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-300"
            >
              Nombre
            </label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              defaultValue={initialData.nombre}
              required
              className="w-full rounded-xl border border-slate-600 bg-slate-950/70 px-3 py-2 text-sm text-slate-50 outline-none ring-1 ring-transparent transition focus:border-red-400 focus:ring-red-500/70"
              placeholder={categoria === "pokemon" ? "Pikachu" : "Agumon"}
            />
          </div>
          <div>
            <label
              htmlFor="tipo"
              className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-300"
            >
              Tipo
            </label>
            <input
              id="tipo"
              name="tipo"
              type="text"
              defaultValue={initialData.tipo}
              required
              className="w-full rounded-xl border border-slate-600 bg-slate-950/70 px-3 py-2 text-sm text-slate-50 outline-none ring-1 ring-transparent transition focus:border-red-400 focus:ring-red-500/70"
              placeholder={categoria === "pokemon" ? "Eléctrico" : "Fuego"}
            />
          </div>
          {categoria === "digimon" && (
            <div>
              <label
                htmlFor="nivel"
                className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-300"
              >
                Nivel
              </label>
              <input
                id="nivel"
                name="nivel"
                type="text"
                defaultValue={initialData.nivel}
                required
                className="w-full rounded-xl border border-slate-600 bg-slate-950/70 px-3 py-2 text-sm text-slate-50 outline-none ring-1 ring-transparent transition focus:border-red-400 focus:ring-red-500/70"
                placeholder="Rookie, Champion, Ultimate, Mega..."
              />
            </div>
          )}
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-600 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-200 hover:bg-slate-800"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-red-500 via-red-600 to-amber-400 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-950 shadow-md hover:brightness-110"
            >
              {mode === "edit" ? "Guardar cambios" : "Crear"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
