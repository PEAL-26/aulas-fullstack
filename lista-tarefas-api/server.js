const express = require("express");
var cors = require("cors");

const rotas = require('./rotas');

const app = express();

app.use(express.json());
app.use(cors());

rotas(app)

app.listen(3001, "0.0.0.0", ()=>{
    console.log("Servidor Iniciado...")
});
