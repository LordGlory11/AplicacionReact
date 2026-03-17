import { useEffect, useState } from "react";
import Modal from "../components/BaseModal";
import Alertas from "../components/BaseAlerta";
import Tabla from "../components/BaseTabla";
import Navbar from "../components/Navbar";
import {
  getPokemons,
  getDigimons,
  createPokemon,
  updatePokemon,
  deletePokemon,
  createDigimon,
  updateDigimon,
  deleteDigimon,
} from "../utils/peticiones";

export default function Index() {
  const [categoria, setCategoria] = useState("pokemon");
  const [pokemons, setPokemons] = useState([]);
  const [digimons, setDigimons] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [editingItem, setEditingItem] = useState(null);
  const [alert, setAlert] = useState({ type: "success", message: "" });

  const loadData = async () => {
    setLoading(true);
    try {
      const [pokes, digis] = await Promise.all([getPokemons(), getDigimons()]);
      setPokemons(pokes);
      setDigimons(digis);
    } catch (err) {
      setAlert({
        type: "error",
        message: "No se pudieron cargar los datos de la API.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAdd = () => {
    setModalMode("create");
    setEditingItem(null);
    setModalOpen(true);
  };

  const handleEdit = (item) => {
    setModalMode("edit");
    setEditingItem(item);
    setModalOpen(true);
  };

  const handleDelete = async (item) => {
    const confirm = window.confirm(
      `¿Eliminar ${categoria === "pokemon" ? "Pokémon" : "Digimon"} ${
        item.nombre
      }?`
    );
    if (!confirm) return;

    try {
      if (categoria === "pokemon") {
        await deletePokemon(item.id);
      } else {
        await deleteDigimon(item.id);
      }
      setAlert({
        type: "success",
        message: "Registro eliminado correctamente.",
      });
      loadData();
    } catch {
      setAlert({
        type: "error",
        message: "Error al eliminar el registro.",
      });
    }
  };

  const handleSubmitModal = async (data) => {
    try {
      if (categoria === "pokemon") {
        if (modalMode === "create") {
          await createPokemon(data);
        } else if (editingItem) {
          await updatePokemon(editingItem.id, data);
        }
      } else {
        if (modalMode === "create") {
          await createDigimon(data);
        } else if (editingItem) {
          await updateDigimon(editingItem.id, data);
        }
      }

      setAlert({
        type: "success",
        message: "Cambios guardados correctamente.",
      });
      setModalOpen(false);
      setEditingItem(null);
      loadData();
    } catch {
      setAlert({
        type: "error",
        message: "No se pudieron guardar los cambios.",
      });
    }
  };

  const dataActual = categoria === "pokemon" ? pokemons : digimons;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <Navbar />
      <main className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-50">
              Panel de gestión
            </h1>
          </div>
          <div className="inline-flex rounded-full bg-slate-900/80 p-1 text-xs ring-1 ring-slate-700">
            <button
              type="button"
              onClick={() => setCategoria("pokemon")}
              className={`rounded-full px-4 py-1.5 font-semibold tracking-wide transition ${
                categoria === "pokemon"
                  ? "bg-gradient-to-r from-red-500 via-red-600 to-amber-400 text-slate-950"
                  : "text-slate-200 hover:text-white"
              }`}
            >
              Pokémon
            </button>
            <button
              type="button"
              onClick={() => setCategoria("digimon")}
              className={`rounded-full px-4 py-1.5 font-semibold tracking-wide transition ${
                categoria === "digimon"
                  ? "bg-gradient-to-r from-sky-500 via-sky-600 to-indigo-400 text-slate-950"
                  : "text-slate-200 hover:text-white"
              }`}
            >
              Digimon
            </button>
          </div>
        </div>

        <Alertas
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert({ ...alert, message: "" })}
        />

        {loading ? (
          <div className="mt-8 flex justify-center text-sm text-slate-300">
            Cargando datos de la Pokédex...
          </div>
        ) : (
          <Tabla
            titulo={
              categoria === "pokemon" ? "Listado de Pokémon" : "Listado de Digimon"
            }
            categoria={categoria}
            data={dataActual}
            onAdd={handleAdd}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </main>
      <Modal
        isOpen={modalOpen}
        mode={modalMode}
        categoria={categoria}
        initialData={
          editingItem ?? { id: "", nombre: "", nivel: "", tipo: "" }
        }
        onClose={() => {
          setModalOpen(false);
          setEditingItem(null);
        }}
        onSubmit={handleSubmitModal}
      />
    </div>
  );
}
