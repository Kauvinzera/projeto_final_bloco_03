import { useEffect, useState } from "react"
import type Categoria from "../../../models/Categoria"
import CardCategoria from "../cardcategoria/CardCategoria"
import { SyncLoader } from "react-spinners"
import { buscar } from "../../../services/Service"
import { ToastAlerta } from "../../../utils/ToastAlerta"

function ListaCategoria() {

    const [categorias, setCategoria] = useState<Categoria[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(false)

    async function buscarCategorias() {
        console.log("BUSCANDO CATEGORIAS...");

        try {
            setIsLoading(true)

            await buscar('/categorias', setCategoria)
            console.log("DADOS:", categorias);
        } catch (error) {
            ToastAlerta("Erro na busca por postagens", "erro")
        } finally {
            setIsLoading(false)
        }
    }

useEffect(() => {
   console.log("EXECUTOU USEEFFECT");
   buscarCategorias();
}, []);



    return (
        <>
         {isLoading && (
        <div className=" flex justify-center w-full my-8">
            <SyncLoader color="#312e81" size={32}/>
        </div>     
    )}
    <div className="flex justify-center w-full my-4">
        <div className="container flex flex-col">
            {/* !isLoading garante que a mensagem só será exibida após o término do carregamento. */}
            {/* postagem.length === 0 assegura que a mensagem apareça apenas se o array de temas estiver vazio. */}
            {(!isLoading && categorias.length === 0) && 
            (<span className="text-3x1 text-center my-8">
                Nenhuma Postagem foi encontrada!
            </span>)}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {
                categorias.map((categoria) => (
                    <CardCategoria key={categoria.id} categoria={categoria}/>
                ))
            }

            </div>
        </div>
    </div>
        </>
    )
}

export default ListaCategoria