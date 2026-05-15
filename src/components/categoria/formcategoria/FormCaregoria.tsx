import { useState, useEffect } from "react";
import type Categoria from "../../../models/Categoria";
import { criar, atualizar, buscar } from "../../../services/Service";
import { useNavigate, useParams } from "react-router-dom";
import { ToastAlerta } from "../../../utils/ToastAlerta";

interface FormCategoriaProps {
  categoriaInicial?: Categoria;
  onSucesso?: () => void;
}

function FormCategoria({ categoriaInicial, onSucesso }: FormCategoriaProps) {
  const [categoria, setCategoria] = useState<Categoria>({
    id: 0,
    nome: "",
    descricao: "",
    imagem: ""
  });

  const {id} = useParams();
  const navigate = useNavigate();

  useEffect(() => {
  if (id) {
    buscar(`/categorias/${id}`, setCategoria);
  }
}, [id]);

  useEffect(() => {
    if (categoriaInicial) {
      setCategoria(categoriaInicial);
    }
  }, [categoriaInicial]);

  function atualizarEstado(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setCategoria({
      ...categoria,
      [e.target.name]: e.target.value
    });
  }

  async function submit(e: React.FormEvent) {
  e.preventDefault();

  try {
    if (id) {
      await atualizar(`/categorias/${id}`, categoria, () => {});
      ToastAlerta("Categoria atualizada com sucesso!", "info");
      navigate("/")

    } else {
      await criar("/categorias", categoria, () => {});
      ToastAlerta("Categoria criada com sucesso!", "sucesso");
    }

    if (onSucesso) onSucesso();

    setCategoria({
      id: 0,
      nome: "",
      descricao: "",
      imagem: ""
    });

  } catch (error) {
    console.log(error);
    ToastAlerta("Erro ao salvar categoria", "erro");
  }
}

  return (
    <div className="flex justify-center items-center">
        <form
          onSubmit={submit}
          className="bg-emerald-100 p-6 rounded-xl shadow-md flex flex-col gap-4 w-full max-w-lg"
        >
            <h2 className="text-2xl font-bold text-emerald-700">
              {categoria.id !== 0 ? "Atualizar Categoria" : "Criar Categoria"}
            </h2>

            <input
              type="text"
              name="nome"
              placeholder="Nome da categoria"
              value={categoria.nome}
              onChange={atualizarEstado}
              className="border border-black p-2 rounded-lg focus:outline-emerald-500"
            />

            <textarea
              name="descricao"
              placeholder="Descrição"
              value={categoria.descricao}
              onChange={atualizarEstado}
              className="border border-black p-2 rounded-lg focus:outline-emerald-500 h-32 resize-none"
            />

            <input
              type="text"
              name="imagem"
              placeholder="URL da imagem"
              value={categoria.imagem}
              onChange={atualizarEstado}
              className="border border-black p-2 rounded-lg focus:outline-emerald-500"
            />

            <button
              type="submit"
              className="bg-emerald-600 text-white py-2 rounded-lg font-semibold hover:bg-emerald-700 transition"
            >
              {categoria.id !== 0 ? "Atualizar" : "Criar"}
            </button>
        </form>
    </div>
  );
}

export default FormCategoria;