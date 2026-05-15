import { Link } from "react-router-dom"
import ListaCategoria from "../../components/categoria/listacategoria/ListaCategoria"

function Home() {
    return (
        //usa <> </> Pois o return identifica tudo como único, e não quebra
        <>
            <div className="bg-emerald-50 flex justify-center ">
                <div className="container text-black m-4">
                    <div className="flex flex-col gap-4 items-center justify-center py-4 mb-2">     
                        <h2 className="text-5xl font-bold">
                            Seja Bem Vindo!
                        </h2>
                        <p className="text-2xl"> 
                           O que desejas fazer?
                        </p>

                        <div className="flex gap-3">

                        <Link to='/categorias'>
                        <button
                            className="bg-emerald-600 text-white px-4 py-2 rounded-lg border border-emerald-200
                            font-medium transition-all duration-200 hover:bg-emerald-100 hover:shadow-md active:scale-95"
                          >
                            Categorias
                          </button>
                        </Link>
                          
                        <Link to='/criarcategoria'>
                            <button
                            className="bg-emerald-600 text-white px-4 py-2 rounded-lg
                            font-medium shadow-md transition-all duration-200
                            hover:bg-emerald-700 hover:shadow-lg active:scale-95"
                          >
                            Cadastrar Categoria
                          </button>
                        </Link>

                        </div>

                    </div>

                    <div className="flex justify-center items-center w-full">
                        <img src="https://res.cloudinary.com/dtof53opg/image/upload/v1778853217/SAFARMNA_y3xaiw.png" alt="South America Farma" className="w-1/2  mx-auto">
                        </img>
                    </div>
                </div>
            </div>
            <ListaCategoria/>
        </>
    )
}

export default Home