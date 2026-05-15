import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import type Categoria from "../../../models/Categoria";
import { buscar, deletar } from "../../../services/Service";
import { ToastAlerta } from "../../../utils/ToastAlerta";

function DeletarCategoria() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const [categoria, setCategoria] = useState<Categoria | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);

  async function buscarPorId(id: string) {
    try {
      await buscar(`/categorias/${id}`, (data: Categoria) => {
        setCategoria(data);
        setLoading(false);
      });
    } catch (error) {
      ToastAlerta("Erro ao buscar categoria", "erro");
      setLoading(false);
    }
  }

  useEffect(() => {
    if (id) buscarPorId(id);
  }, [id]);

  function retornar() {
    navigate("/categorias");
  }

  async function apagarCategoria() {
    if (!id) return;

    setIsDeleting(true);

    try {
      await deletar(`/categorias/${id}`);
      ToastAlerta("Categoria deletada com sucesso!", "sucesso");
      navigate("/categorias");
    } catch (error) {
      ToastAlerta("Erro ao deletar categoria.", "erro");
      setIsDeleting(false);
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center mt-10 text-emerald-700 font-semibold">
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
          className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700"
        >
          Voltar
        </button>
      </div>
    );
  }

  return (
    <div className="flex justify-center mt-10">
      <div className="bg-white shadow-md rounded-xl p-6 w-full max-w-xl flex flex-col gap-4 border border-gray-100">

        <h1 className="text-2xl font-bold text-red-600 text-center">
          Confirmar exclusão
        </h1>

        <p className="text-gray-600 text-center">
          Você tem certeza que deseja deletar esta categoria?
        </p>

        <img
          src={
            categoria.imagem && categoria.imagem !== "-"
              ? categoria.imagem
              : "https://via.placeholder.com/150"
          }
          alt={categoria.nome}
          className="w-full h-60 object-contain rounded-lg bg-gray-50"
        />

        <h2 className="text-xl font-semibold text-gray-800">
          {categoria.nome}
        </h2>

        <p className="text-gray-600">
          {categoria.descricao}
        </p>

        <div className="flex gap-3 mt-4">
          <button
            onClick={retornar}
            className="w-full bg-gray-300 text-gray-800 py-2 rounded hover:bg-gray-400"
          >
            Cancelar
          </button>

          <button
            onClick={apagarCategoria}
            className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 flex justify-center items-center"
          >
            {isDeleting ? (
              <ClipLoader color="#ffffff" size={20} />
            ) : (
              "Deletar"
            )}
          </button>
        </div>

      </div>
    </div>
  );
}

export default DeletarCategoria;