const express = require("express");
var cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

let tarefas = [
  {
    id: 1,
    descricao: "Teste",
    data: "12-11-2025",
    concluida: false,
  },
];

app.get("/tarefas", (request, response) => {
  const listaTarefas = tarefas.map((tarefa, posicao) => {
    let mostrarEstado = "Não";

    if (tarefa.concluida == true) {
      mostrarEstado = "Sim";
    } else {
      mostrarEstado = "Não";
    }

    return {
      id: posicao + 1,
      descricao: tarefa.descricao,
      data: tarefa.data,
      concluida: mostrarEstado,
    };
  });

  response.send(listaTarefas);
});

app.post("/tarefas", (request, response) => {
  const input = request.body; // {descricao, data, concluida}
  
  let descricao = input.descricao;
  let data = input.data;
  let concluida = input.concluida;

  tarefas.push({ descricao, data, concluida });
  response.send("Sucesso.");
});

app.put("/tarefas/:id", (request, response) => {
  const id = request.params.id;
  let posicao = Number(id) - 1;
  let tarefa = tarefas[posicao];

  const input = request.body;

  tarefa.descricao = input.descricao;
  tarefa.data = input.data;
  tarefa.concluida = input.concluida;

  tarefas = tarefas.map((tarefaMap, posicaoMap) => {
    if (posicaoMap == posicao) {
      return tarefa;
    } else {
      return tarefaMap;
    }
  });

  response.send("Sucesso.");
});

app.delete("/tarefas/:id", (request, response) => {
  const id = request.params.id;
  let posicao = Number(id) - 1;

  let novasTarefas = [];
  for (let posicaoTarefa = 0; posicaoTarefa < tarefas.length; posicaoTarefa++) {
    if (posicaoTarefa === posicao) continue;

    novasTarefas.push(tarefas[posicaoTarefa]);
  }

  tarefas = novasTarefas;
  response.send("Sucesso.");
});

app.listen(3001);

