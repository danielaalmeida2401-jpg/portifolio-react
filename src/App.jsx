import { useState } from 'react'
import Cabecalho from './componentes/cabecalho'
import MeusProjetos from './componentes/meusprojetos'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="App">
        <Cabecalho />
        <MeusProjetos />
      </div>
    </>
  )
}

export default App
