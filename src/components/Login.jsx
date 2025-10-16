import { useInput } from "../hooks/useInput";
import './tarefa.css';
import { useContext, memo, useCallback } from "react";
import { UserContext } from "../contexts/UseContext";



function Login() {
    const nomeDoUsuario = useInput();
    const { setUsuario } = useContext(UserContext);

    const handleSubmit = useCallback((e) => {
        e.preventDefault();
        //validar o nome do usuário
        if (nomeDoUsuario.valor.trim()) {
            setUsuario({ nome: nomeDoUsuario.valor, estaLogado: true });
        }
        //gravar o nome do usuário
    }, [nomeDoUsuario.valor, setUsuario]);

    return (
        <form className="login-form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Digite seu nome"
                value={nomeDoUsuario.valor}
                onChange={nomeDoUsuario.onChange}
                required
            />
            <button className="button-adicionar" type="submit">Entrar</button>
        </form>
    );
}

export default memo(Login);