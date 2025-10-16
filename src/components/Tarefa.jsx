import { useState, memo, useEffect, useCallback } from "react";
import './tarefa.css';

function Tarefa({ texto, id, concluida = false, onRemover, onAtualizarEstado }) {

    const [concluidaLocal, setConcluidaLocal] = useState(concluida);
    const [mostrarNotificacao, setMostrarNotificacao] = useState(false);
    
    // Sincronizar estado local com prop quando ela mudar
    useEffect(() => {
        setConcluidaLocal(concluida);
    }, [concluida]);
    
    const toggleConcluida = useCallback(() => {
        const novoEstado = !concluidaLocal;
        setConcluidaLocal(novoEstado);
        
        // Notificar o componente pai sobre a mudança
        if (onAtualizarEstado) {
            onAtualizarEstado(id, novoEstado);
        }
        
        // Mostrar notificação apenas quando a tarefa for marcada como concluída
        if (novoEstado) {
            setMostrarNotificacao(true);
            // Ocultar a notificação após 3 segundos
            setTimeout(() => {
                setMostrarNotificacao(false);
            }, 3000);
        }
    }, [concluidaLocal, id, onAtualizarEstado]);

    const handleRemover = useCallback(() => {
        if (onRemover) {
            onRemover(id);
        }
    }, [id, onRemover]);



    return (
        <>
            <li className={`container ${concluidaLocal ? 'task-completed' : ''}`}>
                <div className="tarefa-content">
                    <div className="checkbox-wrapper">
                        <input 
                            type="checkbox" 
                            id={`task-${id}`}
                            onChange={toggleConcluida}
                            className="task-checkbox"
                            checked={concluidaLocal}
                        />
                        <label htmlFor={`task-${id}`} className="checkbox-label"></label>
                    </div>
                    <span className={`task-text ${concluidaLocal ? 'concluida' : ''}`}>
                        {texto}
                    </span>
                </div>
                <button className="button button-remove" onClick={handleRemover}>
                    <span className="button-icon">🗑️</span>
                    <span className="button-text">Remover</span>
                </button>
                
                {/* Animação de celebração quando completar tarefa */}
                {concluidaLocal && (
                    <div className="completion-celebration">
                        <span className="celebration-icon">🎉</span>
                        <span className="celebration-icon">✨</span>
                        <span className="celebration-icon">🎊</span>
                    </div>
                )}
            </li>
            
            {/* Notificação de tarefa concluída */}
            {mostrarNotificacao && (
                <div className="task-notification">
                    <div className="notification-content">
                        <span className="notification-icon">✅</span>
                        <span className="notification-text">Tarefa concluída!</span>
                        <span className="notification-icon">🎉</span>
                    </div>
                </div>
            )}
        </>
    );
}
export default memo(Tarefa);