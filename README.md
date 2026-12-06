# TWA 2026/27 — projeto · project template

Tecnologias Web Avançadas · Licenciatura em Engenharia Informática · ISLA Gaia · 2026/27 · David Vaz ([@davidmgvaz](https://github.com/davidmgvaz))

## Grupo · Group

Turma: Dia

| Membro · Member | Nº | Entidade · Entity | Endpoints da API pública (lista · um item) · Public API endpoints (list · one item) |
| :--- | :--- | :--- | :--- |
| Gonçalo Pereira | a22403631 | Receita (Recipe) | GET /search.php?s= · GET /lookup.php?i=:id[cite: 9] |
| Guilherme Silva | a22403214 | Ingrediente (Ingredient) | GET /list.php?i=list · GET /filter.php?i=:ingrediente[cite: 9] |
| Gonçalo Dias | a22404774 | Categoria (Category) | GET /categories.php · GET /filter.php?c=:categoria[cite: 9] |
| David Moreira | a22408312 | Área/Origem (Area) | GET /list.php?a=list · GET /filter.php?a=:area[cite: 9] |

*Uma entidade por membro, de ponta a ponta: ecrãs Vue (M1), modelo e endpoints (M2), secção do relatório (M3) — e as perguntas da parte B do teste são sobre a tua entidade.

## Tema · Theme

| Tema · Theme | Receitas · Recipes |
| API pública (M1) · Public API (M1) | [TheMealDB](https://www.themealdb.com/api.php) |
| URL base da API · API base URL | https://www.themealdb.com/api/json/v1/1/ |
| Entidades (uma por membro) · Entities (one per member) | Receita · Ingrediente · Categoria · Área/Origem |

## Como correr · How to run

1. Garantir que o **MongoDB** está a correr localmente na porta `27017`.
2. Configurar o ficheiro `server/.env` com `PORT=3000` e `MONGODB_URI=mongodb://127.0.0.1:27017/twa-projeto`.

```sh
# 1. Popular a base de dados (seed idempotente) e arrancar o servidor
cd server
npm install
npm run seed
npm run dev      # http://localhost:3000

# 2. Num segundo terminal, arrancar o cliente Vue
cd client
npm install
npm run dev      # http://localhost:5173
```

## Estrutura · Structure

`client/` frontend Vue 3 + Vite + Vue Router (M1)[cite: 8]
* `src/`
  * `main.js` — `createApp(App).use(router).mount('#app')`[cite: 8]
  * `App.vue` — navegação / navigation[cite: 8]
  * `router.js` — uma rota por ecrã (Aula 06) / *one route per screen*[cite: 8]
  * `Home.vue` — página inicial: tema, grupo / *home page: theme, group*[cite: 8]
  * `api/getJSON.js` — o fetch das fichas: `res.ok` + JSON / *the fetch from the fichas*[cite: 8]
  * `entities/` — pasta com as entidades do projeto[cite: 8]
* `public/data/items.json` — dados do exemplo / *example data*[cite: 8]
`server/` API Express + MongoDB — a partir da Aula 08 (M2) / *from Aula 08 (M2)*[cite: 8]

> **Regra:** Uma pasta por entidade em `client/src/entities/<entidade>/`, com `api.js`, `<Entidade>List.vue`, `<Entidade>Detail.vue` e, no M1, `<Entidade>Form.vue`. As rotas da entidade entram no `router.js` e o link na `App.vue` — ver os comentários[cite: 8].
## Calendário · Calendar

| Marco · Milestone | O quê · What | Peso · Weight | Prazo · Deadline |
| M2 | API própria Node + Express + MongoDB — uma entidade por membro, com relações; o frontend passa a usá-la · your own API — one entity per member, with relations; the frontend switches to it | 15% | dom. · Sun 06/12/2026 |

## M2 — API Própria (Entidade Receita / Recipe)

### Endpoints de `/api/recipes` (Gonçalo Pereira · a22403631)

| Método | Endpoint | Descrição | Respostas |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/recipes` | Lista receitas com paginação (`?page=`) e pesquisa (`?q=`), populando `category`. | `200` |
| `GET` | `/api/recipes/:id` | Obtém o detalhe de uma receita por `_id`, populando `category`. | `200`, `404` |
| `POST` | `/api/recipes` | Valida com Zod e cria uma nova receita no MongoDB. | `201`, `400` |
| `PUT` | `/api/recipes/:id` | Valida com Zod e atualiza uma receita existente por `_id`. | `200`, `400`, `404` |
| `DELETE` | `/api/recipes/:id` | Remove uma receita por `_id`. | `204`, `404` |

### Relação entre entidades (`Recipe` -> `Category`)

* O modelo `Recipe` referencia a entidade `Category` através de `category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true }`, usando `.populate('category')` nos endpoints `GET /api/recipes` e `GET /api/recipes/:id`.
* **Nota sobre `Category`:** Como a entidade `Category` (responsabilidade de Gonçalo Dias · a22404774) ainda não se encontrava concluída/entregue aquando desta implementação, foi criado um modelo mínimo provisório de `Category` para suportar o `seed.js` idempotente, a validação de referência e o `.populate('category')`.
* **O que falta integrar:** Substituir o modelo mínimo provisório de `Category` pelo modelo/rotas finais da entidade `Category` assim que estiverem concluídos, e alimentar a seleção de categoria no `RecipeForm.vue` diretamente a partir de `GET /api/categories`.

### Endpoints de `/api/areas` (David Moreira · a22408312)

| Método | Endpoint | Descrição | Respostas |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/areas` | Lista áreas ordenadas por nome; pesquisa (`?q=`), filtro (`?continent=`) e paginação (`?page=&limit=`). | `200`, `400` |
| `GET` | `/api/areas/:id` | Detalhe por `_id`, com `.populate('signatureIngredient', 'name category')`. | `200`, `404` |
| `POST` | `/api/areas` | Valida com Zod e cria. | `201`, `400` |
| `PUT` · `PATCH` | `/api/areas/:id` | Substitui · atualiza só os campos enviados (`runValidators: true`). | `200`, `400`, `404` |
| `DELETE` | `/api/areas/:id` | Remove. | `204`, `404` |

### Relação `Area` -> `Ingredient`

* Cada área guarda o `_id` do seu ingrediente característico: `signatureIngredient: { type: ObjectId, ref: 'Ingredient' }`. O `ref` fica do lado da área porque cada área tem **um** ingrediente característico; o ingrediente não guarda nenhuma lista de áreas.
* Em `server/data/areas.json` o ingrediente vem pelo nome (campo natural). O `seed.js` das áreas troca-o pelo `_id` com `Ingredient.findOne({ name })`, por isso corre **depois** do seed dos ingredientes.
* Os pratos de exemplo (`meals`) ficam **embutidos** na área: só existem dentro dela.
* As regras do `schema.js` (zod) e do `model.js` são as do `AreaForm.vue`: nome com pelo menos 3 caracteres e descrição obrigatória com pelo menos 5.

## Declaração de IA · AI declaration

Utilizámos ferramentas de IA generativa como apoio ao desenvolvimento do projeto:
* **O quê e onde:** Apoio na estruturação dos modelos Mongoose (`Recipe` e modelo mínimo `Category`), esquemas de validação com Zod, rotas REST de `/api/recipes` (`server/src/routes/recipes.routes.js`), tratamento centralizado de erros (`server/src/errors.js`), script `seed.js` idempotente e adaptação dos componentes Vue (`RecipeList.vue`, `RecipeDetail.vue`, `RecipeForm.vue` e `api.js`).
* **Como foi verificado:** Todo o código gerado foi revisto manualmente, adaptado à arquitetura do repositório e testado localmente através do `npm run seed` (executado múltiplas vezes para confirmar idempotência), pedidos HTTP às rotas `/api/recipes` e testes completos no browser (criar, persistência após reload, editar, erros de validação `400` e apagar).


## Perguntas Frequentes 
1. A API não tem detalhe por ID, só lista. O detalhe pode usar list() e find?

Resposta / Procedimento: Sim, o detalhe pode utilizar a função list() combinada com um find para localizar o item, devendo essa opção ser explicitamente descrita no README.   


2. A API utiliza um nome ou slug em vez de um número para identificar os itens. Como fica a rota?

Resposta / Procedimento: A rota mantém-se estruturada como /:id e o link gerado a partir da lista leva o identificador (seja nome ou slug) que a função get() espera receber.   


3. A API não suporta paginação. Como se resolve?

Resposta / Procedimento: A lista pode ficar sem paginação ou pode ser aplicado um slice diretamente no api.js. Não há perda de pontos por a API não paginar nativamente.   


4. E se a API pública falhar (problemas de CORS, chave ou limite de pedidos)?

Resposta / Procedimento: Deve ser acautelada uma alternativa de segurança: guardar uma amostra JSON estática na pasta public/data/ do projeto para servir de reserva. O api.js lê a partir daí em caso de falha, e essa situação deve ser referida no README.   


5. A utilização de Inteligência Artificial generativa é permitida?

Resposta / Procedimento: Sim, é permitida como apoio ao desenvolvimento em casa, mas exige uma declaração obrigatória no README a detalhar o quê, onde e como foi verificado. É importante garantir que dominas o código, uma vez que na Parte B do teste (a realizar a 14/01) serás questionado/a a explicar o código da tua entidade.   

