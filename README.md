# Task Manager Full Stack

Esse projeto é uma aplicação de gerenciamento de tarefas que eu desenvolvi pra praticar e demonstrar conceitos de desenvolvimento Full Stack na prática.
A ideia foi construir algo simples de usar, mas com uma estrutura bem organizada por trás, separando bem front-end e back-end e utilizando tecnologias modernas.

---

## Tecnologias utilizadas
No projeto eu utilizei:

* **Front-end:** Angular 17+ (com TypeScript, RxJS e Signals)
* **Back-end:** ASP.NET Core Web API (.NET 9)
* **Banco de dados:** SQL Server
* **ORM:** Entity Framework Core
* **Versionamento:** Git

---

## O que a aplicação faz
Basicamente, é um gerenciador de tarefas completo:

* Criar novas tarefas
* Listar todas as tarefas
* Editar tarefas existentes
* Excluir tarefas
* Marcar como concluída ou pendente

Além disso:
* O estado das tarefas é controlado de forma eficiente
* A API foi construída seguindo uma arquitetura limpa, usando Minimal APIs e injeção de dependência
* A interface foi pensada pra ser simples, rápida e responsiva

---

## Como rodar o projeto/Pré-requisitos

Você precisa ter instalado:

* .NET SDK (versão 9 ou superior)
* Node.js
* Angular CLI
* SQL Server rodando

---

### 1. Configurar o banco de dados

No arquivo `appsettings.json`, atualize a string de conexão (`DefaultConnection`) com os dados do seu SQL Server.

Depois disso, rode o comando abaixo pra criar o banco:

```bash
dotnet ef database update
```

---

### 2. Rodar o back-end

Entre na pasta da API e execute:

```bash
dotnet run
```

---

### 3. Rodar o front-end

Entre na pasta do Angular e execute:

```bash
npm install
ng serve -o
```

---

Pronto! A aplicação já abre no navegador 

---

*Desenvolvido por Adriano Lucena*
