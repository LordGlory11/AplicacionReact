import { useState } from "react";
import { useNavigate } from "react-router";
import { login } from "../utils/peticiones";

export default function LoginPage() {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await login(usuario, password);
      localStorage.setItem("token", data.token);
      localStorage.setItem("usuario", data.usuario.usuario);
      navigate("/");
    } catch (err) {
      setError(
        err?.response?.data?.mensaje || "No se pudo iniciar sesión. Intenta de nuevo."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 px-4">
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-slate-900/80 p-8 shadow-2xl ring-1 ring-red-500/40">
        <div className="pointer-events-none absolute inset-0 opacity-40 mix-blend-screen">
          <div className="absolute -left-16 -top-16 h-40 w-40 rounded-full bg-red-500 blur-3xl" />
          <div className="absolute -bottom-20 right-0 h-52 w-52 rounded-full bg-yellow-400 blur-3xl" />
        </div>

        <div className="relative">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-md shadow-red-500/40">
              <div className="h-8 w-8 rounded-full border-[3px] border-slate-900 bg-gradient-to-b from-red-600 to-red-800 shadow-inner shadow-black/30" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-red-200">
                Bienvenido
              </p>
              <h1 className="text-2xl font-extrabold tracking-tight text-white">
                Inicia sesión en la Pokedex
              </h1>
            </div>
          </div>

          <p className="mb-6 text-sm text-slate-300">
            Bienvenido entrenador
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="usuario"
                className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-200"
              >
                Usuario
              </label>
              <input
                id="usuario"
                type="text"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                className="w-full rounded-xl border border-slate-600 bg-slate-900/70 px-3 py-2.5 text-sm text-slate-50 shadow-sm outline-none ring-1 ring-transparent transition focus:border-red-400 focus:ring-red-500/70"
                placeholder="ash"
                autoComplete="username"
                required
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-200"
              >
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-600 bg-slate-900/70 px-3 py-2.5 text-sm text-slate-50 shadow-sm outline-none ring-1 ring-transparent transition focus:border-red-400 focus:ring-red-500/70"
                placeholder="••••••••"
                autoComplete="current-password"
                required
              />
            </div>

            {error && (
              <p className="rounded-xl border border-red-500/60 bg-red-500/10 px-3 py-2 text-xs font-medium text-red-100">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-500 via-red-600 to-amber-400 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-red-900/50 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Ingresando..." : "Entrar a la Pokédex"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

