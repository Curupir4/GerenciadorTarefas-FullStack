# Gerenciador de Tarefas - Full Stack #

Desafio técnico desenvolvido para o Bootcamp Web Front (ANGULAR + ASP.NET), com integração entre **Angular** e **ASP.NET Core**.

#  Tecnologias Utilizadas #

- **Front-end:** Angular 17+
- **Back-end:** ASP.NET Core Web API (C#)
- **Banco de Dados:** SQL Server
- **ORM:** Entity Framework Core
- **Estilização:** CSS3 Customizado

# Funcionalidades #
- Listagem de tarefas em tempo real (Ordenadas por mais recentes).
- Criação de novas tarefas com status padrão "Pendente".
- Atualização de status e exclusão com confirmação.
- Identidade visual personalizada (Favicon e cores da empresa).

# Como executar o projeto #

# 1. Configuração do Back-end #
1. Vá até a pasta do projeto Web API.
2. Ajuste a 'DefaultConnection' no arquivo 'appsettings.json'.
3. Rode o comando: dotnet ef database update
4. Inicie a API com: dotnet run

# 2. Configuração do Front-end #
1. Vá até a pasta GerenciadorTarefas-Front.
2. Instale as dependências: npm install
3. Inicie o servidor: ng serve
4. Acesse: http://localhost:4200

---
Desenvolvido por **Adriano-Lucena**.