import { useEffect, useState, useContext, useCallback } from "react";
import { UserContext } from "../context/UserContext";
import { useInput } from "./hooks/useInput"
import './Tarefa.css'

const API_URL = "https://crudcrud.com/api/37a260c7cc5e4e6fa45177c95def6bb6/tarefas"

function ListasTarefas() {
    const [tarefas, setTarefas] = useState([])
    const tarefa = useInput();
    const {usuario} = useContext(UserContext)
    const [filtro, setFiltro] = useState("todas")
    const tarefasFiltradas = tarefas.filter(tarefa => {
        if (filtro === "todas") return tarefa;
        if (filtro === "concluida") return tarefa.concluida;
        if (filtro === "nãoConcluida") return !tarefa.concluida;
        return true;
    })

    console.log('executado')

    const alternarConcluir = (identidade) => {
        const novaLista = tarefas.map((tarefa) => {
            if (tarefa._id === identidade) {
                return {...tarefa, concluida: !tarefa.concluida}
            }
            return tarefa;
        })
        const tarefaAtualizada = novaLista.find(tarefa => tarefa._id === identidade)
        const {_id, ...dadosParaAtualizar} = tarefaAtualizada
        
        fetch(API_URL+'/'+identidade,{
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(dadosParaAtualizar)
        })
        .then(() => setTarefas(novaLista))
        .catch(error => console.error("Erro ao altualizar a tarefa", error))
    }
    
    useEffect(() => {
        fetch(API_URL)
        .then(res => res.json())
        .then(dados => setTarefas(dados))
        .catch(error => console.error("Erro de requisição de tarefas", error))
        console.log("buscou")
    },[])
    const handleSubmit = (e) => {
        e.preventDefault();
        if (tarefa.valor === "") return;
        const novaTarefa = {usuario: usuario.nome, texto: tarefa.valor, concluida: false}
        fetch(API_URL, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(novaTarefa) 
        })
        .then(res => res.json())
        .then(tarefacriada =>{
            setTarefas([...tarefas, tarefacriada]);
            tarefa.limpar();
        })
        .catch(error => console.error("Erro de requisição de tarefas", error))
    }
    const handleRemove = useCallback((id) => {

         fetch(API_URL+'/'+id, {
            method: 'DELETE'
         })
         .then(response => {
            if (response.ok) {
                setTarefas(tarefas.filter(item => item._id !== id));  
            }
         })
         .catch(error => console.error("Erro na remoção da tarefa", error)) 
    },[])
    
    return(
        <>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Digite sua nova Tarefa"
                value={tarefa.valor}
                onChange={tarefa.onChange}/>
                <button type="submit">Adicionar</button>
            </form>
            <label>Tudo</label><button onClick={() => setFiltro("todas")}>filtrar</button>
            <label>Concluida</label><button onClick={() => setFiltro("concluida")}>filtrar</button>
            <label>Não Concluida</label><button onClick={() => setFiltro("nãoConcluida")}>filtrar</button>
            <ul>
                {tarefasFiltradas 
                    .filter(tarefa => tarefa.usuario === usuario.nome)
                    .map(tarefa => 
                            <li key={tarefa._id}><button onClick={() => alternarConcluir(tarefa._id)}>{tarefa.concluida ? 'desmarcar' : 'Concluir'}</button>
                                <span className={tarefa.concluida ? 'concluida': ''}>{tarefa.texto}</span>
                                <button onClick={() => handleRemove(tarefa._id)}>Remover</button>
                            </li>)}
            </ul>
        </>
    )
}
export default ListasTarefas