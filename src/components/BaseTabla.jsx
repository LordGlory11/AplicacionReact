export default function Tabla({
  titulo,
  categoria,
  data = [],
  onAdd,
  onEdit,
  onDelete,
}) {
  const color =
    categoria === "pokemon"
      ? "from-red-500 via-red-600 to-amber-400"
      : "from-sky-500 via-sky-600 to-indigo-400";

  return (
    <div className="relative flex w-full flex-col rounded-3xl bg-slate-900/80 text-slate-50 shadow-xl ring-1 ring-slate-800/80">
      <div className="flex items-center justify-between gap-4 border-b border-slate-700/60 px-6 py-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">{titulo}</h2>
        </div>
        <button
          type="button"
          onClick={onAdd}
          className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${color} px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-950 shadow-md hover:brightness-110`}
        >
          <span className="text-base leading-none">＋</span>
          Agregar
        </button>
      </div>
      <div className="max-h-[420px] w-full overflow-auto px-4 pb-4 pt-2">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-700/70 text-xs uppercase tracking-wide text-slate-300">
              <th className="px-3 py-2">ID</th>
              <th className="px-3 py-2">Nombre</th>
              {categoria === "digimon" && <th className="px-3 py-2">Nivel</th>}
              <th className="px-3 py-2">Tipo</th>
              <th className="px-3 py-2 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="px-3 py-6 text-center text-xs text-slate-400"
                >
                  No hay registros todavía. Haz clic en{" "}
                  <span className="font-semibold">Agregar</span> para crear el
                  primero.
                </td>
              </tr>
            ) : (
              data.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-slate-800/60 last:border-0 hover:bg-slate-800/60"
                >
                  <td className="px-3 py-2 align-middle text-xs text-slate-200">
                    {item.id}
                  </td>
                  <td className="px-3 py-2 align-middle text-sm font-medium">
                    {item.nombre}
                  </td>
                  {categoria === "digimon" && (
                    <td className="px-3 py-2 align-middle text-xs text-slate-200">
                      {item.nivel}
                    </td>
                  )}
                  <td className="px-3 py-2 align-middle text-xs text-slate-200">
                    {item.tipo}
                  </td>
                  <td className="px-3 py-2 text-right text-xs">
                    <button
                      type="button"
                      onClick={() => onEdit(item)}
                      className="mr-2 inline-flex items-center rounded-full bg-slate-700 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-100 hover:bg-slate-600"
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(item)}
                      className="inline-flex items-center rounded-full bg-red-600/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-50 hover:bg-red-500"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
