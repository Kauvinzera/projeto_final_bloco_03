import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/navbar/Navbar'
import Footer from './components/footer/Footer'
import Home from './pages/home/Home'
import ListaCategoria from './components/categoria/listacategoria/ListaCategoria'
import FormCategoria from './components/categoria/formcategoria/FormCaregoria'
import VisualizarCategoria from './components/categoria/visualizarcategoria/VisualizarCategoria'
import DeletarCategoria from './components/categoria/deletarcategoria/DeletarCategoria'
import { ToastContainer } from 'react-toastify'

function App() {
  return (
    <>
    <ToastContainer />
      <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar/>

        <main className='flex-1'>
        <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path='/home' element={<Home/>}></Route>
          <Route path='/categorias' element={<ListaCategoria/>}></Route>
          <Route path='/criarcategoria' element={<FormCategoria/>}></Route>
          <Route path='/editarcategoria/:id' element={<FormCategoria/>}></Route>
          <Route path="/categoria/:id" element={<VisualizarCategoria/>}></Route>
          <Route path="/deletarcategoria/:id" element={<DeletarCategoria/>}></Route>

        </Routes>
        </main>
        <Footer></Footer>
        </div>
      </BrowserRouter>
    </>
  )
}

export default App
