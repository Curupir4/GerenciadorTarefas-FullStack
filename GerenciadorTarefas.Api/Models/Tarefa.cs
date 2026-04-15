using System.ComponentModel.DataAnnotations;

namespace GerenciadorTarefas.Api.Models
{
    public class Tarefa
    {
        [Key] // Define o ID (Chave Primária)
        public int Id { get; set; }

        [Required]
        [StringLength(100)]
        public string Titulo { get; set; } = string.Empty;

        public string Descricao { get; set; } = string.Empty;

        [Required]
        public string Status { get; set; } = "Pendente"; // Valores padrão: Pendente ou Concluída

        public DateTime DataCriacao { get; set; } = DateTime.Now;
    }
}