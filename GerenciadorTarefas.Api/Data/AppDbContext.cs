using Microsoft.EntityFrameworkCore;
using GerenciadorTarefas.Api.Models;

namespace GerenciadorTarefas.Api.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        // Cria tabela "Tarefas" no banco de dados
        public DbSet<Tarefa> Tarefas { get; set; }
    }
}