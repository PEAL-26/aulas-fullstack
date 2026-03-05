const readline = require("node:readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function prompt(mensagem = "") {
  console.clear();
  return new Promise((resolve) => {
    rl.question(`${mensagem} \nR: `, (result) => {
      resolve(result);
    });
  });
}

let tarefas = [];

async function mostrarMenu() {
  let menu = await prompt(`
        Lista de Tarefas
        
        Menu:
        1 - Adicionar
        2 - Alterar
        3 - Remover
        4 - Listar`);

  switch (menu) {
    case "1":
      return await adicionar();
    case "2":
      return await alterar();
    case "3":
      return await remover();
    case "4":
      return listar();
    default:
      return mostrarMenu();
  }
}

async function adicionar() {
  let descricao = await prompt("Insira a descrição: ");
  let data = await prompt("Insira a data (dia-mes-ano): ");
  let concluidaInput = await prompt("Foi concluida (1 - Sim / 2 - Não)?: ");

  if (concluidaInput == 1) {
    concluida = true;
  } else {
    concluida = false;
  }
  tarefas.push({ descricao, data, concluida });
  await mostrarMenu();
}

async function alterar() {
  const listarTarefas = tarefas.map((tarefa, posicao) => {
    let mostrarEstado = "Não";

    if (tarefa.concluida == true) {
      mostrarEstado = "Sim";
    } else {
      mostrarEstado = "Não";
    }

    return `${posicao + 1} - Descrição: ${tarefa.descricao} | Data: ${
      tarefa.data
    } | Concluída: ${mostrarEstado}\n\t`;
  });

  let posicaoTarefa = await prompt(`
              Tarefas:
      ${listarTarefas}

      Escolha a tarefa a ser alterada:
        `);

  let posicao = posicaoTarefa - 1;
  let tarefa = tarefas[posicao];

  tarefa.descricao = await prompt("Insira a nova descrição: ");
  tarefa.data = await prompt("Insira a nova data (dia-mes-ano): ");
  let concluidaInput = await prompt("Foi concluida (1 - Sim / 2 - Não)?: ");

  if (concluidaInput == 1) {
    tarefa.concluida = true;
  } else {
    tarefa.concluida = false;
  }

  tarefas = tarefas.map((tarefaAntiga, posicaoTarefa) => {
    if (posicaoTarefa == posicao) {
      return tarefa;
    }

    return tarefaAntiga;
  });

  await mostrarMenu();
}

async function remover() {
  const listarTarefas = tarefas.map((tarefa, posicao) => {
    let mostrarEstado = "Não";

    if (tarefa.concluida == true) {
      mostrarEstado = "Sim";
    } else {
      mostrarEstado = "Não";
    }

    return `${posicao + 1} - Descrição: ${tarefa.descricao} | Data: ${
      tarefa.data
    } | Concluída: ${mostrarEstado}\n\t`;
  });

  let posicaoTarefa = await prompt(`
              Tarefas:
      ${listarTarefas}

      Escolha a tarefa a ser removida:
        `);

  let posicao = posicaoTarefa - 1;

  let novaTarefas = tarefas.filter(
    (_, posicaoTarefa) => posicaoTarefa != posicao
  );

  tarefas = novaTarefas;
  await mostrarMenu();
}

async function listar() {
  const listarTarefas = tarefas.map((tarefa, posicao) => {
    let mostrarEstado = "Não";

    if (tarefa.concluida == true) {
      mostrarEstado = "Sim";
    } else {
      mostrarEstado = "Não";
    }

    return `${posicao + 1} - Descrição: ${tarefa.descricao} | Data: ${
      tarefa.data
    } | Concluída: ${mostrarEstado}\n\t`;
  });

  const menu = await prompt(`
      Lista de tarefas

      1 - Voltar ao menu

      Tarefas:
      ${listarTarefas}
      `);

  if (menu == 1) {
    await mostrarMenu();
  }
}

mostrarMenu();
