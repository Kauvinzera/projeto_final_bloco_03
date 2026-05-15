import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import type Categoria from "../../../models/Categoria";
import { buscar } from "../../../services/Service";

function VisualizarCategoria() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [categoria, setCategoria] = useState<Categoria | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      buscar(`/categorias/${id}`, (data: Categoria) => {
        setCategoria(data);
        setLoading(false);
      });
    }
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center mt-10 text-emerald-700">
        Carregando categoria...
      </div>
    );
  }

  if (!categoria) {
    return (
      <div className="flex flex-col items-center mt-10 gap-4">
        <p>Categoria não encontrada</p>
        <button
          onClick={() => navigate("/categorias")}
          className="bg-emerald-600 text-white px-4 py-2 rounded"
        >
          Voltar
        </button>
      </div>
    );
  }

  return (
    <div className="flex justify-center mt-10">
      <div className="bg-white shadow-md rounded-xl p-6 w-full max-w-xl flex flex-col gap-4">

        <img
          src={
            categoria.imagem && categoria.imagem !== "-"
              ? categoria.imagem
              : "https://via.placeholder.com/150"
          }
          alt={categoria.nome}
          className="w-full h-60 object-contain rounded-lg bg-emerald-50"
        />

        <h1 className="text-2xl font-bold text-emerald-700">
          {categoria.nome}
        </h1>

        <p className="text-gray-700">
          {categoria.descricao}
        </p>

        <button
          onClick={() => navigate("/categorias")}
          className="bg-emerald-600 text-white py-2 rounded hover:bg-emerald-700"
        >
          Voltar
        </button>

      </div>
    </div>
  );
}

export default VisualizarCategoria;