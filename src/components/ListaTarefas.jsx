import Tarefa from "./Tarefa";
import './tarefa.css';
import { useContext, useEffect, useState, useMemo, useCallback } from "react";
import { useInput } from "../hooks/useInput";
import { UserContext } from "../contexts/UseContext";

const API_URL = "https://crudcrud.com/api/e067dc5a8f3e43aea60348cc5de4bfa6/tarefas";
function ListaTarefas() {

    const [tarefas, setTarefas] = useState([]);
    const [filtro, setFiltro] = useState('todas'); // 'todas', 'pendentes', 'concluidas'
    const tarefa = useInput();
    const { usuario, setUsuario } = useContext(UserContext);




    //Buscar os dados na API assim que o componente for montado
    useEffect(() => {
        if (usuario?.nome) {
            fetch(API_URL)
                .then((res) => res.json())
                .then((dados) => {
                    // Filtrar apenas as tarefas do usuário logado
                    const tarefasDoUsuario = dados.filter(tarefa => tarefa.usuario === usuario.nome);
                    setTarefas(tarefasDoUsuario);
                })
                .catch((error) => console.error("Erro ao buscar tarefas:", error));
        }
    }, [usuario?.nome]);

    const handleSubmit = useCallback((e) => {
        e.preventDefault();
        if (tarefa.valor === "") {
            alert("Por favor, insira uma tarefa válida!");
        } else {
            //Enviar a nova tarefa para a API com o nome do usuário
            const nova = {
                texto: tarefa.valor.trim(),
                usuario: usuario.nome,
                concluida: false,
                dataCreacao: new Date().toISOString()
            };

            fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(nova)
            })
                .then((res) => res.json())
                .then((tarefaCriada) => {
                    setTarefas([...tarefas, tarefaCriada]);
                    tarefa.limpar();
                })
                .catch((error) => console.error("Erro ao adicionar tarefa:", error));
        }
    }, [tarefa.valor, usuario.nome, tarefas, tarefa]);

    const handleRemoverTarefa = useCallback((id) => {
        // Remover tarefa da API
        fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        })
            .then(() => {
                // Atualizar estado local removendo a tarefa
                setTarefas(tarefas.filter(tarefa => tarefa._id !== id));
            })
            .catch((error) => console.error("Erro ao remover tarefa:", error));
    }, [tarefas]);

    const handleAtualizarTarefa = useCallback((id, novoEstado) => {
        // Atualizar estado local da tarefa
        setTarefas(tarefas.map(tarefa =>
            tarefa._id === id ? { ...tarefa, concluida: novoEstado } : tarefa
        ));
    }, [tarefas]);

    // Filtrar tarefas baseado no filtro selecionado - usando useMemo
    const tarefasFiltradas = useMemo(() => {
        return tarefas.filter(tarefa => {
            switch (filtro) {
                case 'pendentes':
                    return !tarefa.concluida;
                case 'concluidas':
                    return tarefa.concluida;
                default:
                    return true; // 'todas'
            }
        });
    }, [tarefas, filtro]);

    // Contar tarefas por categoria - usando useMemo
    const contadores = useMemo(() => ({
        todas: tarefas.length,
        pendentes: tarefas.filter(t => !t.concluida).length,
        concluidas: tarefas.filter(t => t.concluida).length
    }), [tarefas]);

    // Handlers dos filtros memoizados
    const handleFiltroTodas = useCallback(() => setFiltro('todas'), []);
    const handleFiltroPendentes = useCallback(() => setFiltro('pendentes'), []);
    const handleFiltroConcluidas = useCallback(() => setFiltro('concluidas'), []);

    const handleLogout = useCallback(() => {
        setUsuario({ nome: null, estaLogado: false });
        setTarefas([]); // Limpar tarefas ao fazer logout
    }, [setUsuario]);

    return (
        <>
            <div className="app-container">
                <div className="user-header">
                    <div className="user-info">
                        <span className="welcome-message">Bem-vindo, {usuario?.nome}!</span>
                        <span className="tasks-count">{contadores.todas} tarefa{contadores.todas !== 1 ? 's' : ''}</span>
                    </div>
                    <button
                        className="button-logout"
                        onClick={handleLogout}
                    >
                        Sair
                    </button>
                </div>

                {/* Filtros de tarefa */}
                <div className="task-filters">
                    <button
                        className={`filter-button ${filtro === 'todas' ? 'active' : ''}`}
                        onClick={handleFiltroTodas}
                    >
                        <span className="filter-icon">📋</span>
                        <span className="filter-text">Todas</span>
                        <span className="filter-count">{contadores.todas}</span>
                    </button>
                    <button
                        className={`filter-button ${filtro === 'pendentes' ? 'active' : ''}`}
                        onClick={handleFiltroPendentes}
                    >
                        <span className="filter-icon">⏳</span>
                        <span className="filter-text">Pendentes</span>
                        <span className="filter-count">{contadores.pendentes}</span>
                    </button>
                    <button
                        className={`filter-button ${filtro === 'concluidas' ? 'active' : ''}`}
                        onClick={handleFiltroConcluidas}
                    >
                        <span className="filter-icon">✅</span>
                        <span className="filter-text">Concluídas</span>
                        <span className="filter-count">{contadores.concluidas}</span>
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <input
                        className="input-tarefa"
                        type="text"
                        placeholder="Insira uma nova tarefa"
                        value={tarefa.valor}
                        onChange={tarefa.onChange}
                    />
                    <button className="button-adicionar" type="submit">Adicionar Tarefa</button>
                </form>

                <ul>
                    {tarefasFiltradas.length > 0 ? (
                        tarefasFiltradas.map((item) => (
                            <Tarefa
                                key={item._id}
                                id={item._id}
                                texto={item.texto}
                                concluida={item.concluida}
                                onRemover={handleRemoverTarefa}
                                onAtualizarEstado={handleAtualizarTarefa}
                            />
                        ))
                    ) : (
                        <li className="no-tasks">
                            {filtro === 'todas' && '📝 Nenhuma tarefa ainda. Que tal adicionar uma?'}
                            {filtro === 'pendentes' && '🎉 Parabéns! Não há tarefas pendentes.'}
                            {filtro === 'concluidas' && '⏳ Nenhuma tarefa concluída ainda.'}
                        </li>
                    )}
                </ul>
            </div>
        </>
    );
}

export default ListaTarefas;
