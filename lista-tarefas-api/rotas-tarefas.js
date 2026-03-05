const { connection } = require("./connection");

function rotasTarefa(app) {
  app.get("/tarefas", async (request, response) => {
    const conn = await connection;
    const [result] = await conn.execute("SELECT * FROM tarefas");
    const listaTarefas = result.map((tarefa) => {
      return {
        ...tarefa,
        concluida: tarefa.concluida ? "Sim" : "Não",
      };
    });

    response.send(listaTarefas);
  });

  app.post("/tarefas", async (request, response) => {
    const input = request.body; // {descricao, data, concluida}

    let descricao = input.descricao;
    let data = input.data;
    let concluida = input.concluida;

    const conn = await connection;
    await conn.execute(
      `
      INSERT INTO tarefas (descricao, data, concluida) 
      VALUES (?, ?, ?)`,
      [descricao, data, concluida]
    );

    response.send("Sucesso.");
  });

  app.put("/tarefas/:id", async (request, response) => {
    const id = request.params.id;
    const input = request.body;

    let descricao = input.descricao;
    let data = input.data;
    let concluida = input.concluida;

    const conn = await connection;
    await conn.execute(
      `UPDATE 
        tarefas 
      SET 
        descricao=?,
        data=?,
        concluida=?
      WHERE id=?`,
      [descricao, data, concluida, id]
    );

    response.send("Sucesso.");
  });

  app.delete("/tarefas/:id", async (request, response) => {
    const id = request.params.id;

    const conn = await connection;
    await conn.execute("DELETE FROM tarefas WHERE id=?", [id]);

    response.send("Sucesso.");
  });
}

module.exports = rotasTarefa;
