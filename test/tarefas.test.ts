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

test("concluidas lista só as tarefas concluídas", () => {
  const lista = new ListaDeTarefas();
  const a = lista.adicionar("A");
  lista.adicionar("B");
  lista.concluir(a.id);
  assert.deepEqual(lista.concluidas().map((x) => x.titulo), ["A"]);
});
