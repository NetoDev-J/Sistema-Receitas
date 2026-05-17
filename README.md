# 🍽️ Sistema de Gerenciamento de Receitas

## Aplicação fullstack para gerenciamento de receitas, permitindo criar, listar, editar e excluir registros de forma dinâmica.

## 🛠️ Tecnologias
### 🔙 Backend
- Node.js
- Express
- CORS
Supabase (PostgreSQL)
### 🔜 Frontend
- HTML5
- CSS3
- JavaScript (Vanilla)

## 📦 Estrutura do Projeto

### 📦 sistema-receitas
```bash
├── node_modules
├── src
│   ├── index.html      # Interface
│   ├── script.js       # Lógica frontend
│   ├── style.css       # Estilização
│   └── index.js        # API (backend)
├── package.json
├── package-lock.json
```
## ⚙️ Funcionalidades
```
✅ Criar receitas
✅ Listar receitas
✅ Editar receitas
✅ Excluir receitas
✅ Integração com banco de dados em nuvem
✅ Interface dinâmica com DOM
```
🔌 API REST
```bash
Método	Endpoint	Descrição
GET	/receitas	Lista todas as receitas
POST	/receitas	Cria uma nova receita
PATCH	/receitas/:id	Atualiza uma receita
DELETE	/receitas/:id	Remove uma receita
``` 

## 🗄️ Banco de Dados

### Tabela: receitas

```bash
Campo	Tipo
id	integer (PK)
nome	text
ingredientes	text
modo_preparo	text
tempo_preparo	text
```
## ⚙️ Configuração

### 1️⃣ Clone o projeto
git clone https://github.com/seu-usuario/sistema-receitas.git
cd sistema-receitas
### 2️⃣ Instale as dependências

### Baixe e instale o Node.js:

https://nodejs.org

Instale a versão:

    LTS


### npm install
Esse comando irá instalar:

    express
    cors
    @supabase/supabase-js


### 3️⃣ Configure o Supabase

### Primeiro 
No supabase crie a tabela:

    create table receitas (
        id bigint generated always as identity primary key,

        nome text not null,

        ingredientes text not null,

        modo_preparo text not null,

        tempo_preparo text not null
    );

### Depois
No arquivo src/index.js:

    const supabase = createClient(
    'SUA_PROJECT_URL',
    'SUA_ANON_KEY'
    )

### 4️⃣ Rodar a API

No terminal:
        
    node src/index.js

### 5️⃣ Rodar o Frontend

Abra no navegador:

    src/index.html



## 🔄 Fluxo da Aplicação

```bash
Frontend (HTML/CSS/JS)
        ↓
Fetch API
        ↓
Backend (Express)
        ↓
Supabase (Banco de Dados)
```

## Execução da aplicação:

### 1º Tela inicial
<img width="1345" height="717" alt="image" src="https://github.com/user-attachments/assets/63f8a375-81a0-4c5a-b654-642ed2a0265b" />

### 2º Preenchimento dos campos e registro
<img width="1141" height="704" alt="image" src="https://github.com/user-attachments/assets/bdbc8c58-6030-472e-ac8d-4384d1db9b25" />


### 3º Registro salvo e disponível para edição e remoção
<img width="1141" height="704" alt="image" src="https://github.com/user-attachments/assets/19333c71-d5dc-4a2b-a6f0-7d0e8ebe91f4" />

### 4º Registro salvo no banco de dados (supabase)
<img width="1141" height="704" alt="image" src="https://github.com/user-attachments/assets/594fa01f-59e8-4cf5-ab84-96f80e34bcfb" />






## Este projeto envolve:

- Integração frontend + backend
- Consumo de API com fetch
- CRUD completo
- Manipulação de DOM
- Uso de banco de dados remoto

## 👨‍💻 Autor

Desenvolvido por José Alves
