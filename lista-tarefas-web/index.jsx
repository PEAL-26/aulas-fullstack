import React from "react";
import { createRoot } from "react-dom/client";

import { useState, useEffect } from "react";

function App() {
  // useState / useEffect
  const [tarefas, actualizarTarefas] = useState([]);

  const [id, setId] = useState(-1);
  const [descricao, setDescricao] = useState("");
  const [data, setData] = useState("");
  const [concluida, setConcluida] = useState(false);

  const [limpar, setLimpar] = useState(false);

  useEffect(() => {
    if (limpar == true) {
      actualizarTarefas([]);
      setLimpar(false);
    }
  }, [limpar]);

  function carregar() {
    fetch("http://localhost:3001/tarefas", {
      method: "GET",
    }).then((resposta) => {
      resposta.json().then((dados) => {
        console.log(dados);
        actualizarTarefas(dados);
      });
    });
  }

  useEffect(() => {
   carregar()
  }, []);

  async function remover(id) {
    await fetch(`http://localhost:3001/tarefas/${id}`, { method: "DELETE" });
    carregar();
  }

  async function guardar() {
   await fetch("http://localhost:3001/usuarios", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ nome: "teste", email: "pedro1@email.com", senha: "1234" }),
    });
    // if (id == -1) {
    //   fetch("http://localhost:3001/tarefas", {
    //     method: "POST",
    //     headers: { "content-type": "application/json" },
    //     body: JSON.stringify({ descricao, data, concluida }),
    //   });
    // } else {
    //   fetch(`http://localhost:3001/tarefas/${id}`, {
    //     method: "PUT",
    //     headers: { "content-type": "application/json" },
    //     body: JSON.stringify({ descricao, data, concluida }),
    //   });
    // }

    carregar();
    setDescricao("");
    setData("");
    setConcluida(false);
    setId(-1);
  }

  function alterar(id, tarefa) {
    setDescricao(tarefa.descricao);
    setData(tarefa.data);
    setConcluida(tarefa.concluida);
    setId(id);
  }

  // fetch
  return (
    <div>
      <h1>Lista de Tarefas!</h1>

      <div>
        <label>Descrição: </label>
        <input
          value={descricao}
          onChange={(event) => {
            setDescricao(event.currentTarget.value);
          }}
        />
      </div>

      <div>
        <label>Data: </label>
        <input
          type="date"
          value={data}
          onChange={(event) => setData(event.currentTarget.value)}
        />
      </div>

      <div>
        <label>Concluída? </label>
        <input
          type="checkbox"
          checked={concluida}
          onChange={(event) => {
            setConcluida(event.currentTarget.checked);
          }}
        />
      </div>

      <br />

      <button
        onClick={async () => {
          await guardar();
        }}
      >
        Guardar
      </button>
      <button onClick={() => setLimpar(true)}>Limpar Tudo</button>

      <br />
      <br />

      <div style={{ display: "flex", flexDirection: "row", gap: "8px" }}>
        <span>Id</span>
        <span>Descrição</span>
        <span>Data</span>
        <span>Concluída</span>
      </div>

      <div>
        {tarefas.map((tarefa, posicao) => {
          return (
            <div style={{ display: "flex", flexDirection: "row", gap: "8px" }}>
              <span>{tarefa.id}</span>
              <span>{tarefa.descricao}</span>
              <span>{tarefa.data}</span>
              <span>{tarefa.concluida}</span>
              <button onClick={() => alterar(tarefa.id, tarefa)}>
                Alterar
              </button>
              <button onClick={() => remover(tarefa.id)}>Remover</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const root = createRoot(document.getElementById("app"));

root.render(<App />);
