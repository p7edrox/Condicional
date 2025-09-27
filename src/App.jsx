import './App.css'
import Celular from './componentes/celular'
import Festa from './componentes/Festa'
import Fifa from './componentes/Fifa'
import Jogo from './componentes/Jogo'
import Moto from './componentes/Moto'
import Condicional from './componentes/Condicional'

function App() {
  return (
    <div className='app'>
      <h1>Renderização de Condição</h1>
      <Condicional/>
      <Celular/>
      <Moto/>
      <Festa/>
      <Fifa/>
      <Jogo/>
    </div>
  )
}

export default App
