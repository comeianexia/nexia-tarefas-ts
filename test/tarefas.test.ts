import test from "node:test";
import assert from "node:assert/strict";
import { ListaDeTarefas } from "../src/tarefas.ts";

test("adiciona com id sequencial e título sem espaços nas pontas", () => {
  const lista = new ListaDeTarefas();
  assert.equal(lista.adicionar("  Comprar pão ").titulo, "Comprar pão");
  assert.equal(lista.adicionar("Estudar").id, 2);
});

test("título vazio lança erro", () => {
  assert.throws(() => new ListaDeTarefas().adicionar("   "), /Título obrigatório/);
});

test("concluir tira a tarefa das pendentes", () => {
  const lista = new ListaDeTarefas();
  const t = lista.adicionar("Revisar PR");
  lista.adicionar("Escrever teste");
  lista.concluir(t.id);
  assert.deepEqual(lista.pendentes().map((x) => x.titulo), ["Escrever teste"]);
});

test("concluir ou remover id inexistente lança erro", () => {
  const lista = new ListaDeTarefas();
  assert.throws(() => lista.concluir(99), /não encontrada/);
  assert.throws(() => lista.remover(99), /não encontrada/);
});

test("listar devolve cópias: mudar o retorno não altera a lista", () => {
  const lista = new ListaDeTarefas();
  lista.adicionar("Original");
  lista.listar()[0].titulo = "Alterado";
  assert.equal(lista.listar()[0].titulo, "Original");
});

test("adicionar sem prioridade usa media", () => {
  assert.equal(new ListaDeTarefas().adicionar("Sem prioridade").prioridade, "media");
});

test("adicionar guarda a prioridade informada", () => {
  const lista = new ListaDeTarefas();
  lista.adicionar("Com prioridade", "baixa");
  assert.equal(lista.listar()[0].prioridade, "baixa");
});

test("porPrioridade devolve só as tarefas da prioridade pedida", () => {
  const lista = new ListaDeTarefas();
  lista.adicionar("A", "alta");
  lista.adicionar("B", "baixa");
  lista.adicionar("C", "alta");
  assert.deepEqual(lista.porPrioridade("alta").map((t) => t.titulo), ["A", "C"]);
});

test("porPrioridade sem correspondência devolve lista vazia", () => {
  const lista = new ListaDeTarefas();
  lista.adicionar("A", "alta");
  assert.deepEqual(lista.porPrioridade("baixa"), []);
});

test("listar ordena por alta, media e baixa", () => {
  const lista = new ListaDeTarefas();
  lista.adicionar("B", "baixa");
  lista.adicionar("M", "media");
  lista.adicionar("A", "alta");
  assert.deepEqual(lista.listar().map((t) => t.titulo), ["A", "M", "B"]);
});

test("listar mantém a ordem de criação entre tarefas de mesma prioridade", () => {
  const lista = new ListaDeTarefas();
  lista.adicionar("baixa 1", "baixa");
  lista.adicionar("alta 1", "alta");
  lista.adicionar("baixa 2", "baixa");
  lista.adicionar("alta 2", "alta");
  assert.deepEqual(lista.listar().map((t) => t.titulo), ["alta 1", "alta 2", "baixa 1", "baixa 2"]);
});

test("alterarPrioridade reposiciona a tarefa e o desempate segue a ordem de criação", () => {
  const lista = new ListaDeTarefas();
  const primeira = lista.adicionar("Primeira", "baixa");
  lista.adicionar("Segunda", "alta");
  assert.deepEqual(lista.listar().map((t) => t.titulo), ["Segunda", "Primeira"]);
  assert.equal(lista.alterarPrioridade(primeira.id, "alta").prioridade, "alta");
  assert.deepEqual(lista.listar().map((t) => t.titulo), ["Primeira", "Segunda"]);
});

test("alterarPrioridade com id inexistente lança erro com o id", () => {
  assert.throws(() => new ListaDeTarefas().alterarPrioridade(99, "alta"), { message: "Tarefa 99 não encontrada" });
});

test("adicionar devolve cópia: mudar o retorno não altera a lista", () => {
  const lista = new ListaDeTarefas();
  lista.adicionar("Original", "baixa").prioridade = "alta";
  assert.equal(lista.listar()[0].prioridade, "baixa");
});

test("alterarPrioridade devolve cópia: mudar o retorno não altera a lista", () => {
  const lista = new ListaDeTarefas();
  const { id } = lista.adicionar("Original", "baixa");
  lista.alterarPrioridade(id, "media").prioridade = "alta";
  assert.equal(lista.listar()[0].prioridade, "media");
});

test("pendentes sai ordenado por prioridade, sem as concluídas", () => {
  const lista = new ListaDeTarefas();
  lista.adicionar("B", "baixa");
  lista.adicionar("M", "media");
  lista.adicionar("A", "alta");
  lista.concluir(lista.adicionar("Concluída", "alta").id);
  assert.deepEqual(lista.pendentes().map((t) => t.titulo), ["A", "M", "B"]);
});
