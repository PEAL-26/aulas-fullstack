const mysql = require("mysql2/promise");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  database: "lista_tarefas_db",
});

module.exports = { connection };
