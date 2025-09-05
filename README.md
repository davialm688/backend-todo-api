# API de Tarefas (To-Do List)

API RESTful para gerenciamento de tarefas construída com Node.js, Express e MySQL.

## 🚀 Começando

### Pré-requisitos
- Node.js 16+
- MySQL 8.0+
- npm ou yarn

### Instalação

1. Clone o repositório
2. Instale as dependências: `npm install`
3. Configure as variáveis de ambiente no `.env`
4. Inicialize o banco de dados: `npm run init-db`
5. Execute as migrations: `npm run migrate`
6. Inicie o servidor: `npm run dev`

## 📋 Endpoints

- `POST /tarefas` - Criar tarefa
- `GET /tarefas` - Listar todas as tarefas
- `GET /tarefas/:id` - Buscar tarefa por ID
- `PUT /tarefas/:id` - Atualizar tarefa
- `DELETE /tarefas/:id` - Excluir tarefa

## 🧪 Testes

Execute os testes: `npm test`

## 🐳 Docker

Execute com Docker: `docker-compose up`