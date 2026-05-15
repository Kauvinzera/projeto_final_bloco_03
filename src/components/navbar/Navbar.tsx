import { Link } from "react-router-dom"

function Navbar() {
return (
    <>
        <div className="w-full flex justify-center py-4 bg-emerald-600 text-white"> 
            <div className="container flex justify-between text-lg mx-8"> 
                <Link to="/home" className="text-2xl font-extrabold tracking-widest text-white hover:text-emerald-200 transition-all duration-300 hover:scale-110 drop-shadow-sm">
                    SAFarma
                </Link>
                
                <div className='flex gap-4'>
                    <Link to="/categorias" className="hover:underline">Categorias</Link>
                    <Link to="/criarcategoria" className="hover:underline">Cadastrar Categoria</Link>
                </div>
            </div>
        </div>
    </>
)
}

export default Navbar