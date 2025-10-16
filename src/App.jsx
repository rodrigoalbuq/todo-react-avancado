import './components/tarefa.css';
import ListaTarefas from "./components/ListaTarefas";
import { useState, useMemo } from "react";
import Login from './components/Login';
import { UserContext } from './contexts/UseContext';




function App() {
  const [usuario, setUsuario] = useState({ nome: null, estaLogado: false });

  // Memoizar o valor do context para evitar re-renderizações desnecessárias
  const contextValue = useMemo(() => ({
    usuario,
    setUsuario
  }), [usuario]);

  return (
    <UserContext.Provider value={contextValue} >
      <main>
        <div className="app-container">
          <h1>To-Do List App</h1>
          {usuario.estaLogado ? (
            <ListaTarefas />
          ) : (
            <Login />
          )}
        </div>
      </main>
    </UserContext.Provider>
  )
}

export default App;
