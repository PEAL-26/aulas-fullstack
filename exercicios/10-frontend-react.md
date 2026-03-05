## Aula 10 – Frontend com ReactJS

### 10.1 – Criar projeto ReactJS

1. **Comandos de criação de projeto**  
   Lista os comandos que usarias para:

   - Criar um novo projeto React.
   - Entrar na pasta do projeto.
   - Iniciar o servidor de desenvolvimento.

2. **Estrutura básica do projeto**  
   Desenha ou descreve a estrutura de pastas/ficheiros principais de um projeto React criado por ti (por exemplo, `src/main.jsx`, `src/App.jsx`, etc.).

### 10.2 – Estado: useState

3. **Contador simples**  
   Descreve e/ou escreve o código de um componente `Contador` que:

   - Usa `useState` para guardar um valor numérico.
   - Tem um botão “+1” que aumenta o valor.
   - Mostra o valor atual na tela.

4. **Campo de texto controlado**  
   Cria um componente que tenha:

   - Um `input` de texto controlado por `useState`.
   - Um `<p>` que mostra, em tempo real, o que o utilizador está a escrever.

5. **Lista de tarefas em memória com useState**  
   Cria um componente que:
   - Usa `useState` para guardar um array de tarefas (só no frontend, sem API).
   - Tem um input para digitar o nome de uma nova tarefa.
   - Um botão para adicionar a tarefa à lista.
   - Mostra a lista de tarefas em `<li>` ou `<div>`.

### 10.3 – useEffect

6. **useEffect de montagem**  
   Cria um componente que:

   - Usa `useEffect` sem dependências para mostrar um `console.log("Componente montou")` quando o componente é montado.
   - Garante que o log só aparece uma vez.

7. **useEffect dependente de estado**  
   Reutiliza o componente `Contador` e adiciona um `useEffect` que:

   - Executa sempre que o valor do contador mudar.
   - Faz um `console.log` com o novo valor.

8. **Simular título da página**  
   Usa `useEffect` para, sempre que o contador mudar, atualizar o `document.title` com o valor atual (por exemplo: “Contador: 5”).

### 10.4 – Consumo de API (fetch)

9. **Conceito de consumo de API no frontend**  
   Escreve, em texto, o que significa “consumir uma API” a partir de um frontend React.

10. **Componente que faz fetch de tarefas**  
    Descreve e/ou escreve o código de um componente que:

    - Usa `useEffect` para chamar uma API de lista de tarefas (por exemplo, `GET /tarefas`).
    - Usa `useState` para guardar a lista de tarefas recebida.
    - Mostra as tarefas na tela.

11. **Estado de carregamento e erro**  
    Melhora o exercício anterior adicionando mais dois estados:

    - `loading` (boolean): começa como `true`, passa a `false` quando os dados chegam ou dá erro.
    - `error` (string ou null): guarda uma mensagem caso a requisição falhe.  
      Mostra na tela mensagens adequadas de “Carregando...” e “Ocorreu um erro” conforme o estado.

12. **Integração com o backend de lista de tarefas**  
    Escreve, em texto, como integrarias o frontend React com o backend Node/Express da aula 9:
    - Quais endpoints seriam usados.
    - Em que momentos chamarias cada método (GET, POST, PUT, DELETE).
    - Como atualizarias o estado do React após cada operação.
