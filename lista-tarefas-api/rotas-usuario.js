const { connection } = require("./connection");
const crypto = require("node:crypto");

function rotasUsuario(app) {
  app.get("/usuarios", async (request, response) => {
    response.send([]);
  });

  app.post("/usuarios", async (request, response) => {
    const conn = await connection;
    const { nome, email, senha } = request.body;

    const [[userFound]] = await conn.execute(
      `SELECT email FROM usuarios 
      WHERE email = ?`,
      [email]
    );

    if (userFound) {
      return response.send({
        error: `Já existe um usuário com esse email(${email})`,
      });
    }

    const senhaHash = crypto.hash("sha256", senha);

    await conn.execute(
      `INSERT INTO usuarios(nome, email, senha_hash) VALUES (?, ?, ?)`,
      [nome, email, senhaHash]
    );

    response.send("Sucesso.");
  });

  app.put("/usuarios/:id", async (request, response) => {
    const id = request.params.id;
    const input = request.body;

    response.send("Sucesso.");
  });

  app.delete("/usuarios/:id", async (request, response) => {
    const id = request.params.id;

    response.send("Sucesso.");
  });
}

module.exports = rotasUsuario;
