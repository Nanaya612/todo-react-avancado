import { useState } from "react"
import { UserContext } from "./context/UserContext"
import ListasTarefas from "./components/listaDeTarefas";
import Login from "./components/login";
import { ListContext } from "./context/ListContext";

function App() {
  const [usuario, setUsuario] = useState({nome: null, estaLogado: false});
  const [tarefas, setTarefas] = useState([])
  return (
    <UserContext.Provider value={{usuario, setUsuario}}>
    <ListContext.Provider value={{tarefas, setTarefas}}>
        <main>
          <h1>To-do list App</h1>
          {usuario.estaLogado ? <ListasTarefas/> : <Login/>}
        </main>
    </ListContext.Provider>
    </UserContext.Provider>
  ) 
}

export default App
