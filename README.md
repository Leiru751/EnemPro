# ENEMPro

Sistema web gratuito de apoio aos estudos e preparação para o Exame Nacional do Ensino Médio (ENEM). Desenvolvido no padrão arquitetural **MVC (Model-View-Controller)**, o projeto reúne conteúdos teóricos, questões com correção automática, guia de redação, simulados por área do conhecimento e cronograma de estudos.

---

## Funcionalidades Principais

- **Autenticação de Usuários:** Sistema de cadastro e login obrigatório para acesso à plataforma.
- **Conteúdos e Questões:** Resumos teóricos por disciplina e módulos de questões com correção automática.
- **Guia de Redação:** Orientações estruturais e critérios de avaliação para a redação do ENEM.
- **Simulados:** Cadernos completos de questões (Linguagens, Ciências Humanas, Ciências da Natureza e Matemática) com gabarito oficial.
- **Cronograma de Estudos:** Organização da rotina semanal de preparação.

---

## Tecnologias Utilizadas

- **Back-end:** Node.js, Express
- **Front-end:** HTML5, CSS3, JavaScript, EJS (Embedded JavaScript Templates)
- **Banco de Dados:** SQLite3

---

## Pré-requisitos: Instalando as Ferramentas

Antes de executar o projeto, instale o **Node.js** e o **Visual Studio Code** em seu computador.

### 1. Instalar o Node.js (e o npm)
O **Node.js** é o ambiente responsável por executar o servidor da aplicação, e o **npm** (gerenciador de pacotes) já vem instalado junto com ele.

1. Acesse o site oficial: [https://nodejs.org/](https://nodejs.org/)
2. Baixe a versão recomendada (**LTS**).
3. Execute o instalador e siga as etapas padrão (*Next* > *Install* > *Finish*).
4. Para confirmar que a instalação funcionou, abra o terminal (Prompt de Comando ou PowerShell) e digite:
   ```bash
   node -v
   npm -v
   ```
   Se aparecerem os números das versões (ex.: `v20.x.x` e `10.x.x`), a instalação foi concluída com sucesso.

### 2. Instalar o Visual Studio Code (VS Code)
1. Acesse o site oficial: [https://code.visualstudio.com/](https://code.visualstudio.com/)
2. Clique em **Download** de acordo com o seu sistema operacional (Windows, Linux ou macOS).
3. Execute o instalador e conclua a instalação.

---

## Como Baixar e Rodar o Projeto Localmente

### Passo 1: Baixar o código do GitHub
Download direto (ZIP):
  1. Na página deste repositório no GitHub, clique no botão verde **`<> Code`**.
  2. Selecione **`Download ZIP`**.
  3. Extraia a pasta compactada em um local de sua preferência.

### Passo 2: Abrir o projeto no VS Code
1. Abra o **Visual Studio Code**.
2. No menu superior, clique em **Arquivo (File)** > **Abrir Pasta (Open Folder)...**
3. Selecione a pasta raiz do projeto **ENEMPro** e clique em **Selecionar Pasta**.

### Passo 3: Instalar as dependências
1. Com o projeto aberto no VS Code, abra o terminal integrado pressionando **`Ctrl + '`** (ou pelo menu superior: **Terminal** > **Novo Terminal**).
2. No terminal, execute o comando abaixo para instalar todas as bibliotecas listadas no `package.json`:
   ```bash
   npm install
   ```
   Aguarde até que a pasta `node_modules` seja criada e o download termine.

### Passo 4: Iniciar o servidor
Ainda no terminal do VS Code, execute:
```bash
npm start
```

Na primeira execução, o sistema criará automaticamente o arquivo do banco de dados (`database/enempro.sqlite`), montará as tabelas e inserirá as questões dos simulados. Aguarde aparecer no terminal a confirmação de que o servidor e o banco estão prontos.

### Passo 5: Acessar no navegador
1. Abra o seu navegador (Google Chrome, Edge, Firefox, etc.).
2. Acesse o endereço:
   ```text
   http://localhost:3000
   ```
3. Crie uma conta na tela de **Cadastro** e faça **Login** para navegar pelas páginas da plataforma.

> **Dica:** Para encerrar o servidor no terminal do VS Code, pressione **`Ctrl + C`**.

---

## Estrutura Básica do Projeto

```text
ENEMPro/
├── controllers/      # Regras de negócio e controle das requisições
├── database/         # Conexão SQLite3, schema.sql e scripts de seed dos simulados
├── models/           # Consultas e manipulação de dados no banco
├── public/           # Arquivos estáticos (CSS, JavaScript do cliente, imagens)
├── routes/           # Definição das rotas da aplicação
├── views/            # Páginas HTML renderizadas com EJS
├── package.json      # Dependências e scripts de execução do projeto
└── server.js         # Arquivo principal de inicialização do servidor (ou app.js)
```
