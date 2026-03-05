## Aula 11 – Projeto integrador fullstack (lógica + Node.js + React)

### Tema do projeto

Vais criar uma aplicação completa de **gestão de despesas pessoais**, onde o utilizador pode:

- Registar despesas (ex.: alimentação, transporte, lazer).
- Visualizar uma lista de despesas.
- Editar/atualizar uma despesa.
- Apagar uma despesa.
- Ver o total gasto e, opcionalmente, filtros por categoria ou por mês.

O objetivo é aplicar tudo o que foi estudado:

- Algoritmos, variáveis, operadores, decisões, repetições
- Arrays, objetos e funções
- Conceitos de frontend, backend e arquitetura client-servidor
- Backend em Node.js com Express (CRUD de despesas)
- Frontend em ReactJS com `useState`, `useEffect` e consumo de API (`fetch` ou `axios`)

---

### Parte 1 – Planeamento (sem código)

1. **Descrição do problema**  
   Escreve um texto (5 a 10 linhas) descrevendo o que a tua aplicação de gestão de despesas deve fazer do ponto de vista do utilizador.

2. **Algoritmo em alto nível**  
   Em formato de lista numerada ou pseudocódigo, descreve o fluxo principal da aplicação:

   - Como o utilizador regista uma nova despesa.
   - Como vê a lista de despesas.
   - Como atualiza uma despesa existente.
   - Como apaga uma despesa.
   - Como o total gasto é calculado.

3. **Modelagem dos dados**  
   Define o modelo de uma despesa, por exemplo:
   ```js
   {
     id: number,
     descricao: string,
     categoria: string, // ex.: "Alimentação", "Transporte"
     valor: number,
     data: string,      // ex.: "2025-01-15"
   }
   ```
   Podes acrescentar outras propriedades se quiseres (ex.: `formaPagamento`, `observacoes`).

---

### Parte 2 – Backend com Node.js e Express

4. **Criar o projeto backend**  
   Cria uma pasta para o backend e:

   - Inicializa o projeto com `npm init` (ou comando equivalente).
   - Instala o `express`.
   - Cria um ficheiro principal (`index.js` ou `server.js`) que:
     - Sobe um servidor numa porta (por exemplo, 3000).
     - Tem uma rota `GET /` que devolve uma mensagem de boas-vindas, por exemplo: `"API de despesas pessoais"`.

5. **Estrutura dos dados em memória**  
   No backend, cria um array em memória para guardar as despesas, por exemplo:

   ```js
   let despesas = [
     {
       id: 1,
       descricao: "Supermercado",
       categoria: "Alimentação",
       valor: 50,
       data: "2025-01-10",
     },
     {
       id: 2,
       descricao: "Autocarro",
       categoria: "Transporte",
       valor: 2.5,
       data: "2025-01-11",
     },
   ];
   ```

6. **CRUD completo de despesas**  
   Implementa os seguintes endpoints:

   - `GET /despesas` – devolve a lista completa de despesas.
   - `POST /despesas` – cria uma nova despesa a partir dos dados enviados no corpo da requisição (`descricao`, `categoria`, `valor`, `data`).
   - `PUT /despesas/:id` – atualiza os dados de uma despesa (por exemplo, mudar o valor ou a categoria).
   - `DELETE /despesas/:id` – remove uma despesa pelo `id`.

7. **Cálculo do total gasto**  
   Cria um endpoint `GET /despesas/total` que:
   - Soma o campo `valor` de todas as despesas.
   - Devolve um objeto com o total, por exemplo: `{ total: 123.45 }`.

---

### Parte 3 – Frontend com ReactJS

8. **Criar o projeto frontend**  
   Cria um projeto React numa pasta separada.  
   Garante que consegues iniciar o servidor de desenvolvimento e ver a aplicação no navegador.

9. **Componente principal de despesas**  
   No React, cria um componente principal (por exemplo, `App` ou `DespesasApp`) que terá:

   - Um formulário com campos para: `descricao`, `categoria`, `valor` e `data`.
   - Um botão para registar a despesa.
   - Uma tabela ou lista para mostrar as despesas já registadas.

10. **Estado com useState**  
    Usa `useState` para:

    - Guardar os valores dos inputs do formulário.
    - Guardar o array de despesas que vem do backend.
    - Guardar o valor total gasto.

11. **Carregar despesas com useEffect**  
    Usa `useEffect` para:

    - Ao montar o componente, fazer uma requisição `GET /despesas` ao backend.
    - Guardar a lista recebida no estado.
    - Mostrar uma mensagem “Carregando...” enquanto a requisição é feita.

12. **Mostrar o total gasto**  
    Faz uma requisição para `GET /despesas/total` (no `useEffect` ou em outro momento adequado) e:

    - Guarda o total num estado específico.
    - Mostra o total gasto na interface (por exemplo, “Total gasto: 123.45 €”).

13. **Criar despesa a partir do frontend**  
    Quando o utilizador submeter o formulário:

    - Enviar uma requisição `POST /despesas` para o backend com os dados do formulário.
    - Atualizar o estado de despesas com a nova despesa retornada pela API (sem precisar recarregar a página).
    - Atualizar o total, chamando novamente o endpoint de total ou recalculando no frontend.
    - Limpar os campos do formulário.

14. **Editar uma despesa**  
    Em cada linha da tabela/lista de despesas, adiciona um botão “Editar” que:

    - Preenche o formulário com os dados da despesa selecionada.
    - Ao confirmar a edição, envia um `PUT /despesas/:id` para o backend.
    - Atualiza o estado de despesas no React com os dados atualizados.
    - Atualiza também o total, se for necessário.

15. **Eliminar uma despesa**  
    Em cada despesa, adiciona um botão “Apagar” que:

    - Envia um `DELETE /despesas/:id` para o backend.
    - Remove a despesa do estado no React.
    - Atualiza o total gasto.
