// Lista de tarefas em memória: criar, priorizar, listar e concluir.
export type Prioridade = "alta" | "media" | "baixa";

const PESO: Record<Prioridade, number> = { alta: 0, media: 1, baixa: 2 };

export interface Tarefa {
  id: number;
  titulo: string;
  concluida: boolean;
  prioridade: Prioridade;
  criadaEm: Date;
}

export class ListaDeTarefas {
  #tarefas: Tarefa[] = [];
  #proximoId = 1;

  adicionar(titulo: string, prioridade: Prioridade = "media"): Tarefa {
    const limpo = titulo.trim();
    if (limpo === "") throw new Error("Título obrigatório");
    const tarefa: Tarefa = { id: this.#proximoId++, titulo: limpo, concluida: false, prioridade, criadaEm: new Date() };
    this.#tarefas.push(tarefa);
    return { ...tarefa };
  }

  listar(): Tarefa[] {
    // Ordena a cópia: #tarefas mantém a ordem de criação, usada no desempate (sort é estável).
    return this.#tarefas.map((t) => ({ ...t })).sort((a, b) => PESO[a.prioridade] - PESO[b.prioridade]);
  }

  pendentes(): Tarefa[] {
    return this.listar().filter((t) => !t.concluida);
  }

  porPrioridade(prioridade: Prioridade): Tarefa[] {
    return this.listar().filter((t) => t.prioridade === prioridade);
  }

  alterarPrioridade(id: number, prioridade: Prioridade): Tarefa {
    const tarefa = this.#tarefas.find((t) => t.id === id);
    if (!tarefa) throw new Error(`Tarefa ${id} não encontrada`);
    tarefa.prioridade = prioridade;
    return { ...tarefa };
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
