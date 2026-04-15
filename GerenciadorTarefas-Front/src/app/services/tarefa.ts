import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TarefaService {
  private apiUrl = 'http://localhost:5295/api/tarefas';

  constructor(private http: HttpClient) {}

  // Listar todas (Você já tinha esse)
  getTarefas(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // Buscar por ID
  getTarefa(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  // Criar nova tarefa
  criarTarefa(tarefa: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, tarefa);
  }

  // Atualizar tarefa (mudar status, título, etc)
  atualizarTarefa(id: number, tarefa: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, tarefa);
  }

  // Excluir tarefa
  deletarTarefa(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}