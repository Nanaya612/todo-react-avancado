import { useContext } from "react";
import { useInput } from "./hooks/useInput";
import { UserContext } from "../context/UserContext";

function Login(){
    const nomeDeusuario = useInput();
    const {setUsuario} = useContext(UserContext)
    //console.log('executado')
    const handleLogin = (e) => {
        e.preventDefault();
        if (nomeDeusuario.valor === "") 
           alert("Por favor digite um usuario!")
        else setUsuario({nome: nomeDeusuario.valor, estaLogado: true})
    }
    return (
        <form onSubmit={handleLogin}>
            <input type="text"
            placeholder="Digite o Usuario"
            value={nomeDeusuario.valor}
            onChange={nomeDeusuario.onChange}/>
            <button type="submit">Entrar</button>
        </form>
    )
}
export default Login