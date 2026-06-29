import {BrowserRouter, Routes, Route} from 'react-router-dom'
import PaginaPrincipal from './pages/PaginaPrincipal'
import PaginaHistorico from './pages/PaginaHistorico'

function App(){
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<PaginaPrincipal />} />
      <Route path="/historico" element={<PaginaHistorico />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App 
