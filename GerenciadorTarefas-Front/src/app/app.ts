import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TarefaService } from './services/tarefa';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {

  tarefas: any[] = [];
  novaTarefaTitulo: string = '';

  constructor(private tarefaService: TarefaService) {}

  ngOnInit(): void {
    this.carregarTarefas();
  }

  trackById(index: number, item: any): number {
    return item?.id ?? index;
  }

  carregarTarefas() {
    this.tarefaService.getTarefas().subscribe({
      next: (dados) => {
        this.tarefas = dados.sort((a: any, b: any) => b.id - a.id);
      },
      error: (erro) => console.error('Erro ao buscar tarefas:', erro)
    });
  }

  salvar() {
    if (!this.novaTarefaTitulo || this.novaTarefaTitulo.trim() === '') return;

    const novaTarefa = {
      id: 0, 
      titulo: this.novaTarefaTitulo,
      descricao: 'Tarefa criada via Gerenciador', 
      status: 'Pendente',
      dataCriacao: new Date().toISOString()
    };

    this.tarefas.unshift(novaTarefa);
    this.novaTarefaTitulo = '';

    this.tarefaService.criarTarefa(novaTarefa).subscribe({
      next: () => {
        this.carregarTarefas(); 
      },
      error: (erro) => {
        console.error('Erro ao salvar:', erro);
        this.carregarTarefas();
        alert("Erro ao salvar! Verifique a API.");
      }
    });
  }

  concluir(tarefa: any) {
    const statusAnterior = tarefa.status;
    tarefa.status = 'Concluída';

    this.tarefaService.atualizarTarefa(tarefa.id, tarefa).subscribe({
      next: () => {},
      error: (erro) => {
        console.error('Erro ao atualizar:', erro);
        tarefa.status = statusAnterior;
      }
    });
  }

  excluir(id: number) {
    if (!window.confirm("Deseja realmente excluir?")) return;

    this.tarefas = this.tarefas.filter(t => t.id !== id);

    this.tarefaService.deletarTarefa(id).subscribe({
      next: () => {},
      error: (erro) => {
        console.error('Erro ao excluir:', erro);
        this.carregarTarefas();
      }
    });
  }
}