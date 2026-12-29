// Lista de tarefas em memória: criar, listar e concluir.
export interface Tarefa {
  id: number;
  titulo: string;
  concluida: boolean;
  criadaEm: Date;
}

export class ListaDeTarefas {
  #tarefas: Tarefa[] = [];
  #proximoId = 1;

  adicionar(titulo: string): Tarefa {
    const limpo = titulo.trim();
    if (limpo === "") throw new Error("Título obrigatório");
    const tarefa: Tarefa = { id: this.#proximoId++, titulo: limpo, concluida: false, criadaEm: new Date() };
    this.#tarefas.push(tarefa);
    return tarefa;
  }

  listar(): Tarefa[] {
    return this.#tarefas.map((t) => ({ ...t }));
  }

  pendentes(): Tarefa[] {
    return this.listar().filter((t) => !t.concluida);
  }

  concluidas(): Tarefa[] {
    return this.listar().filter((t) => t.concluida);
  }

  concluir(id: number): Tarefa {
    const tarefa = this.#tarefas.find((t) => t.id === id);
    if (!tarefa) throw new Error(`Tarefa ${id} não encontrada`);
    tarefa.concluida = true;
    return { ...tarefa };
  }

  remover(id: number): void {
    const antes = this.#tarefas.length;
    this.#tarefas = this.#tarefas.filter((t) => t.id !== id);
    if (this.#tarefas.length === antes) throw new Error(`Tarefa ${id} não encontrada`);
  }
}
