## Aula 9 – Backend com Node.js e Express (CRUD lista de tarefas)

### 9.1 – Conceitos e preparação

1. **Revisão do papel do backend**  
   Escreve um pequeno texto explicando o papel do backend numa aplicação de lista de tarefas.

2. **Endpoints necessários para o CRUD de tarefas**  
   Lista os endpoints da API necessários para um CRUD completo de tarefas, incluindo método HTTP e caminho.  
   Exemplo: `GET /tarefas`, `POST /tarefas`, `PUT /tarefas/:id`, `DELETE /tarefas/:id`.

### 9.2 – Criar projeto com Express

4. **Comandos para iniciar o projeto**  
   Escreve os comandos que usarias para:

   - Criar uma pasta de projeto.
   - Iniciar o projeto com `npm init`.
   - Instalar o `express`.
   - Criar o ficheiro principal (`index.js` ou `server.js`).

5. **Servidor básico com Express (exercício escrito)**  
   Escreve (em texto/código dentro deste ficheiro ou noutro) um exemplo de servidor básico com Express que:

   - Importa o `express`.
   - Cria uma app.
   - Sobe um servidor numa porta (por exemplo 3000).
   - Tem uma rota `GET /` que devolve uma mensagem “API lista de tarefas”.

6. **Comentando o código**  
   No código do servidor básico, adiciona comentários explicando:
   - O que é `app.get`.
   - O que é `req` e `res`.

### 9.3 – CRUD de lista de tarefas (conceitual + código)

7. **Modelagem da tarefa em memória**  
   Define como será representada uma tarefa em memória (sem base de dados real), por exemplo:

   ```js
   {
     id: 1,
     titulo: "Estudar Node",
     concluida: false
   }
   ```

   Escreve 2 ou 3 exemplos de tarefas iniciais num array.

8. **Endpoint GET /tarefas**  
   Escreve o código (ou pseudocódigo) de um endpoint `GET /tarefas` que devolve a lista completa de tarefas.

9. **Endpoint POST /tarefas**  
   Escreve o código (ou pseudocódigo) de um endpoint `POST /tarefas` que:

   - Recebe o `titulo` no corpo da requisição.
   - Cria uma nova tarefa com `concluida: false`.
   - Adiciona ao array.
   - Devolve a tarefa criada.

10. **Endpoint PUT /tarefas/:id**  
    Escreve o código (ou pseudocódigo) de um endpoint `PUT /tarefas/:id` que atualiza o `titulo` e/ou o estado `concluida` de uma tarefa.

11. **Endpoint DELETE /tarefas/:id**  
    Escreve o código (ou pseudocódigo) de um endpoint `DELETE /tarefas/:id` que remove uma tarefa pelo `id`.
