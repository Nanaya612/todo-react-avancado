import { useState } from "react"
import { UserContext } from "./context/UserContext"
import ListasTarefas from "./components/listaDeTarefas";
import Login from "./components/login";

function App() {
  const [usuario, setUsuario] = useState({nome: null, estaLogado: false});
  return (
    <UserContext.Provider value={{usuario, setUsuario}}>
      <main>
        <h1>To-do list App</h1>
        {usuario.estaLogado ? <ListasTarefas/> : <Login/>}
      </main>
    </UserContext.Provider>
  ) 
}

export default App
