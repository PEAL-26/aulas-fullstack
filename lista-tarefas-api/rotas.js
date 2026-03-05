const rotasTarefas = require("./rotas-tarefas");
const rotasUsuario = require("./rotas-usuario");

function rotas(app) {
  rotasTarefas(app);
  rotasUsuario(app);
}

module.exports = rotas;
