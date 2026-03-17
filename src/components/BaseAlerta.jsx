export default function Alertas({ type = "success", message = "", onClose }) {
  if (!message) return null;

  const isError = type === "error";
  const baseColor = isError ? "red" : "emerald";

  return (
    <div className={`mb-4 rounded-2xl border border-${baseColor}-500/40 bg-${baseColor}-500/10 px-4 py-3 text-sm text-${baseColor}-50 shadow`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex h-6 w-6 items-center justify-center rounded-full bg-${baseColor}-500/80 text-xs font-bold`}
          >
            {isError ? "!" : "OK"}
          </span>
          <p className="font-medium">{message}</p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-semibold uppercase tracking-wide text-slate-100/70 hover:text-white"
          >
            Cerrar
          </button>
        )}
      </div>
    </div>
  );
}
