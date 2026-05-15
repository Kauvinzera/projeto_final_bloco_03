import { Link } from "react-router-dom"
import type Categoria from "../../../models/Categoria"

interface CardCategoriaProps {
    categoria: Categoria
}

function CardCategoria({categoria}: CardCategoriaProps) {
    return (
        
        <>
        <div className="bg-blue-300 rounded-xl shadow-md p-4 flex gap-4 items-center hover:shadow-lg transition">
  
  {/* Imagem */}
  <img
  src={
    categoria.imagem && categoria.imagem !== "-"
      ? categoria.imagem
      : "https://via.placeholder.com/64"
  }
  alt={categoria.nome}
  className="w-16 h-16 object-contain rounded-lg bg-emerald-50 p-2"
/>

  {/* Conteúdo */}
  <div className="flex-1">
    <h3 className="text-lg font-bold text-emerald-700">
      {categoria.nome}
    </h3>

    <p className="text-sm text-gray-600 line-clamp-2">
      {categoria.descricao}
    </p>

    <span className="text-xs text-gray-500">
      12 medicamentos
    </span>
  </div>

  {/* Ações */}
  <div className="flex flex-col gap-2">
    <Link
        to={`/categoria/${categoria.id}`}
          className="w-full text-sm px-3 py-1 bg-emerald-50 text-emerald-700 rounded hover:bg-emerald-100 text-center"
        >
          Ver
        </Link>
    <Link
          to={`/editarcategoria/${categoria.id}`}
          className="w-full text-sm px-3 py-1 bg-emerald-600 text-white rounded hover:bg-emerald-700 text-center"
        >
          Editar
    </Link>
    <Link to={`/deletarcategoria/${categoria.id}`}
    className="w-full text-sm px-3 py-1 bg-red-800 text-white rounded hover:bg-red-900 text-center">
        Deletar
    </Link>
  </div>
</div>
        </>
    )
}

export default CardCategoria