# To-Do List App

Uma aplicação de lista de tarefas desenvolvida em React com sistema de autenticação simples.

##  Tecnologias Utilizadas

- **React** 18.2.0 - Biblioteca JavaScript para construção de interfaces
- **Vite** 7.1.7 - Ferramenta de build rápida para desenvolvimento
- **React Context API** - Gerenciamento de estado global
- **CSS3** - Estilização dos componentes
- **JavaScript ES6+** - Linguagem de programação principal

##  Funcionalidades

- Sistema de login/autenticação
- Adicionar, editar e remover tarefas
- Interface responsiva e intuitiva
- Gerenciamento de estado com Context API
- Hooks customizados para reutilização de lógica

##  Estrutura do Projeto

```
src/
├── components/
│   ├── ListaTarefas.jsx    # Componente principal da lista
│   ├── Login.jsx           # Sistema de autenticação
│   ├── Tarefa.jsx          # Componente individual da tarefa
│   └── tarefa.css          # Estilos dos componentes
├── contexts/
│   └── UseContext.jsx      # Context para gerenciamento de estado
├── hooks/
│   └── useInput.jsx        # Hook customizado para inputs
├── App.jsx                 # Componente principal
└── main.jsx               # Ponto de entrada da aplicação
```

##  Como Rodar o Projeto Localmente

### Pré-requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn

### Passos para Instalação

1. **Clone o repositório**
   ```bash
   git clone <url-do-repositorio>
   cd my-app
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```
   ou
   ```bash
   yarn install
   ```

3. **Execute o projeto em modo de desenvolvimento**
   ```bash
   npm run dev
   ```
   ou
   ```bash
   yarn dev
   ```

4. **Acesse a aplicação**
   - Abra seu navegador e acesse `http://localhost:5173`
   - A aplicação será recarregada automaticamente quando você fizer alterações

### Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria uma build otimizada para produção
- `npm run preview` - Visualiza a build de produção localmente

##  Como Usar

1. **Login**: Digite seu nome para acessar a aplicação
2. **Adicionar Tarefa**: Use o formulário para criar novas tarefas
3. **Gerenciar Tarefas**: Marque como concluída, edite ou exclua tarefas conforme necessário

##  Implementação da Aplicação To-Do List com Autenticação e Gerenciamento de Tarefas

- Criada estrutura principal da aplicação em App.jsx com contexto de usuário para autenticação.
- Desenvolvido componente ListaTarefas para exibição e gerenciamento de tarefas, incluindo filtragem e operações CRUD.
- Adicionado componente Login para autenticação de usuário.
- Implementado componente Tarefa para representação individual de tarefas com funcionalidades de conclusão e remoção.
- Introduzido hook personalizado useInput para gerenciar estado de inputs.
- Estilizados componentes com tarefa.css para uma experiência de UI moderna.
- Configurado UserContext para gerenciar estado do usuário entre componentes.
- Configurado Vite para setup do projeto e desenvolvimento.

##  Contribuição

Sinta-se à vontade para contribuir com o projeto! Abra uma issue ou envie um pull request. Obrigado desde ja!

##  Licença

Este projeto está sob a licença ISC.
