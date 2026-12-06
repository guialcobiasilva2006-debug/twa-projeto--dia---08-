# TWA 2026/27 — projeto · project template

Tecnologias Web Avançadas · Licenciatura em Engenharia Informática · ISLA Gaia · 2026/27 · David Vaz ([@davidmgvaz](https://github.com/davidmgvaz))

## Grupo · Group

Turma: Dia

| Membro · Member | Nº | Entidade · Entity | Endpoints da API pública (lista · um item) · Public API endpoints (list · one item) |
| :--- | :--- | :--- | :--- |
| Gonçalo Pereira | a22403631 | Receita (Recipe) | GET /search.php?s= · GET /lookup.php?i=:id |
| Guilherme Silva | a22403214 | Ingrediente (Ingredient) | GET /list.php?i=list · GET /filter.php?i=:ingrediente |
| Gonçalo Dias | a22404774 | Categoria (Category) | GET /categories.php · GET /filter.php?c=:categoria |
| David Moreira | a22408312 | Área/Origem (Area) | GET /list.php?a=list · GET /filter.php?a=:area |

*Uma entidade por membro, de ponta a ponta: ecrãs Vue (M1), modelo e endpoints (M2), secção do relatório (M3) — e as perguntas da parte B do teste são sobre a tua entidade.

## Tema · Theme

| Tema · Theme | Receitas · Recipes |
| API pública (M1) · Public API (M1) | [TheMealDB](https://www.themealdb.com/api.php) |
| URL base da API · API base URL | https://www.themealdb.com/api/json/v1/1/ |
| Entidades (uma por membro) · Entities (one per member) | Receita · Ingrediente · Categoria · Área/Origem |

## Como correr · How to run

Requisitos: Node.js 22.9+, npm, e o **MongoDB Community Server** a correr localmente na porta `27017`.

```sh
# Terminal 1 — servidor (API em http://localhost:3000)
cd server
npm install
npm run seed     # cria os dados iniciais; pode correr várias vezes sem duplicar
npm run dev

# Terminal 2 — cliente Vue (http://localhost:5173)
cd client
npm install
npm run dev
```

* A configuração está em `server/.env.example` (`PORT=3000`, `MONGODB_URI=mongodb://127.0.0.1:27017/twa`). Sem `.env` o servidor usa esses mesmos valores por omissão; para os mudar, copiar `.env.example` para `server/.env` (o `.env` não vai para o repositório).
* O cliente fala com a API através do proxy do Vite (`/api` → `http://localhost:3000`, em `client/vite.config.js`): é preciso ter os dois `npm run dev` a correr.
* O `npm run seed` corre por ordem: categorias → receitas → ingredientes → áreas (as receitas apontam para as categorias e as áreas para os ingredientes).

## Estrutura · Structure

`client/` frontend Vue 3 + Vite + Vue Router (M1)
* `src/`
  * `main.js` — `createApp(App).use(router).mount('#app')`
  * `App.vue` — navegação / navigation
  * `router.js` — uma rota por ecrã (Aula 06) / *one route per screen*
  * `Home.vue` — página inicial: tema, grupo / *home page: theme, group*
  * `api/getJSON.js` — o fetch das fichas: `res.ok` + JSON / *the fetch from the fichas*
  * `entities/` — pasta com as entidades do projeto
* `public/data/items.json` — dados do exemplo / *example data*
`server/` API Express + MongoDB — a partir da Aula 08 (M2) / *from Aula 08 (M2)*

> **Regra:** Uma pasta por entidade em `client/src/entities/<entidade>/`, com `api.js`, `<Entidade>List.vue`, `<Entidade>Detail.vue` e, no M1, `<Entidade>Form.vue`. As rotas da entidade entram no `router.js` e o link na `App.vue` — ver os comentários.
## Calendário · Calendar

| Marco · Milestone | O quê · What | Peso · Weight | Prazo · Deadline |
| :--- | :--- | :--- | :--- |
| M1 | Vue sobre a API pública: lista, detalhe, formulário, routing — um ecrã por membro · Vue over the public API: list, detail, form, routing — one screen per member | 10% | dom. · Sun 08/11/2026 |
| M2 | API própria Node + Express + MongoDB — uma entidade por membro, com relações; o frontend passa a usá-la · your own API — one entity per member, with relations; the frontend switches to it | 15% | dom. · Sun 06/12/2026 |
| M3 | PWA + Canvas + relatório ≤ 2 páginas + apresentação no workshop de 14/01 · PWA + Canvas + report ≤ 2 pages + presentation at the 14/01 workshop | 15% | dom. · Sun 17/01/2027 |

## Quem fez o quê · Who did what

| Membro | Entidade | Servidor (`server/src/entities/<entidade>/`) | Cliente (`client/src/entities/<entidade>/`) | Parte comum |
| :--- | :--- | :--- | :--- | :--- |
| Gonçalo Pereira | Receita (`recipes`) | `model.js`, `schema.js`, `router.js`, `seed.js`, `data/recipes.json` | `RecipeList`, `RecipeDetail`, `RecipeForm`, `api.js` | estrutura base do `server/` (`app.js`, `config.js`, `errors.js`, `validate.js`, `.env.example`), `Home.vue` |
| Guilherme Silva | Ingrediente (`ingredients`) | `model.js`, `schema.js`, `router.js`, `seed.js`, `data/ingredients.json` | `IngredientList`, `IngredientDetail`, `IngredientForm`, `api.js` | repositório inicial, proxy do Vite |
| Gonçalo Dias | Categoria (`categories`) | `model.js`, `schema.js`, `router.js`, `seed.js`, `data/categories.json` | `CategoryList`, `CategoryDetail`, `CategoryForm`, `api.js` | ligação ao MongoDB (`db.js`, `server.js`), ramos do Mongoose no `errors.js`, `src/seed.js` e script `seed` |
| David Moreira | Área/Origem (`areas`) | `model.js`, `schema.js`, `router.js`, `seed.js`, `data/areas.json` | `AreaList`, `AreaDetail`, `AreaForm`, `api.js`, rotas das áreas no `router.js` | — |

## M2 — Endpoints da API · API endpoints

Todas as rotas respondem em JSON: `400 { "errors": { "campo": "mensagem" } }` quando a validação falha, `404 { "error": "…" }` quando o id não existe ou está mal formado, e `404` em JSON para rotas que não existem.

### Relações entre entidades

| Entidade (guarda o `ref`) | Campo | Aponta para | Resolvido com `populate` em |
| :--- | :--- | :--- | :--- |
| Receita | `category` | Categoria | `GET /api/recipes` e `GET /api/recipes/:id` |
| Ingrediente | `recipe` | Receita | `GET /api/ingredients/:id` |
| Categoria | `featuredRecipe` | Receita | `GET /api/categories/:id` |
| Área | `signatureIngredient` | Ingrediente | `GET /api/areas/:id` |

Em todos os casos o `ref` fica do lado que tem «um»: nenhuma entidade guarda listas de `_id` de outra.

### Endpoints de `/api/categories` (Gonçalo Dias · a22404774)

| Método | Endpoint | Descrição | Respostas |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/categories` | Lista ordenada por nome; pesquisa (`?q=`) e paginação (`?page=`, 10 por página). | `200`, `404` |
| `GET` | `/api/categories/:id` | Detalhe por `_id`, com `.populate('featuredRecipe')`. | `200`, `404` |
| `POST` | `/api/categories` | Valida com Zod e cria. | `201`, `400` |
| `PUT` | `/api/categories/:id` | Valida com Zod e atualiza. | `200`, `400`, `404` |
| `DELETE` | `/api/categories/:id` | Remove. | `204`, `404` |

### Endpoints de `/api/ingredients` (Guilherme Silva · a22403214)

| Método | Endpoint | Descrição | Respostas |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/ingredients` | Lista ordenada por nome; pesquisa (`?q=`) e paginação (`?page=`, 10 por página). | `200`, `404` |
| `GET` | `/api/ingredients/:id` | Detalhe por `_id`, com `.populate('recipe')`. | `200`, `404` |
| `POST` | `/api/ingredients` | Valida com Zod e cria. | `201`, `400` |
| `PUT` | `/api/ingredients/:id` | Valida com Zod e atualiza. | `200`, `400`, `404` |
| `DELETE` | `/api/ingredients/:id` | Remove. | `204`, `404` |

### Endpoints de `/api/recipes` (Gonçalo Pereira · a22403631)

| Método | Endpoint | Descrição | Respostas |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/recipes` | Lista receitas; com `?page=` devolve `{ count, page, pages, results }` (10 por página); pesquisa por nome (`?q=`) e filtro por categoria (`?category=<id>`); popula `category`. | `200`, `400` |
| `GET` | `/api/recipes/:id` | Obtém o detalhe de uma receita por `_id`, populando `category`. | `200`, `404` |
| `POST` | `/api/recipes` | Valida com Zod e cria uma nova receita no MongoDB; a categoria tem de existir (senão `400` no campo `category`). | `201`, `400` |
| `PUT` | `/api/recipes/:id` | Valida com Zod e atualiza uma receita existente por `_id`. | `200`, `400`, `404` |
| `PATCH` | `/api/recipes/:id` | Atualização parcial. | `200`, `400`, `404` |
| `DELETE` | `/api/recipes/:id` | Remove uma receita por `_id`. | `204`, `404` |

### Relação entre entidades (`Recipe` -> `Category`)

* O modelo `Recipe` referencia a entidade `Category` através de `category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true }`, usando `.populate('category')` nos endpoints `GET /api/recipes` e `GET /api/recipes/:id`.
* O seed (`server/data/recipes.json`, 14 receitas do TheMealDB) indica a categoria pelo nome; o `seed.js` das receitas troca-o pelo `_id` e por isso corre depois do seed das categorias. No fim, marca a primeira receita de cada categoria como `featuredRecipe` dessa categoria.
* No cliente, o `RecipeForm` escolhe a categoria num `<select>` carregado de `GET /api/categories`, e o `RecipeDetail` mostra a categoria com link para `/categories/:id`.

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

## O que corrigimos do M1 · M1 fixes

No M1 os quatro ecrãs liam da API pública (TheMealDB) e o «criar» guardava num array em memória, que se perdia com um F5. As correções abaixo foram feitas depois do prazo do M1 (08/11) e veem-se no histórico do git.

**Comum às quatro entidades**
* O `api.js` de cada entidade deixou de chamar a TheMealDB e de usar o array local: `list()`, `get()` e `create()` passaram a falar com a nossa API (`/api/<entidade>`, pelo proxy do Vite) e foram acrescentados `update()` e `remove()`. Os erros do servidor chegam aos ecrãs com o estado e as mensagens por campo.
* No M1 não havia edição: o `<Entidade>Form.vue` passou a servir para criar e para editar, com a rota nova `/<entidade>/:id/edit`.
* O detalhe passou a ter **apagar**, com confirmação.
* Os erros 400 da API aparecem no formulário, ao lado do campo.
* Os links da lista e o detalhe passaram a usar o identificador da nossa API em vez do nome/slug da TheMealDB.

**Receitas (Gonçalo Pereira)**
* Lista com pesquisa (`?q`) e paginação (`?page`) pedidas à API; formulário de criar/editar com erros do servidor; apagar no detalhe.

**Ingredientes (Guilherme Silva)**
* No M1 o detalhe de um ingrediente era a lista de receitas que o usam (`filter.php?i=`); passou a ser o documento do ingrediente, com a receita associada resolvida por `populate`.
* Lista com pesquisa e paginação pedidas à API; formulário de criar/editar com erros do servidor; apagar no detalhe.

**Categorias (Gonçalo Dias)**
* No M1 o detalhe de uma categoria era só a lista de refeições (`filter.php?c=`); passou a ser o documento da categoria, com a receita em destaque resolvida por `populate`.
* Lista com pesquisa e paginação pedidas à API; formulário de criar/editar com erros do servidor; apagar no detalhe.

**Áreas/Origens (David Moreira)**
* No M1 o detalhe de uma área era a lista de refeições da TheMealDB (`filter.php?a=`), identificada pelo nome; passou a ser o documento da área (por `_id`), com o ingrediente característico resolvido por `populate` e os pratos de exemplo.
* A paginação era um `slice` no cliente sobre a lista inteira; passou a ser feita pelo servidor (`?page`), com pesquisa (`?q`) e filtro por continente.
* As rotas das áreas tinham desaparecido do `client/src/router.js` numa alteração posterior ao M1 (o link «Áreas/Origens» deixou de abrir); foram repostas, mais a de editar.

## Declaração de IA · AI declaration

Utilizámos ferramentas de IA generativa como apoio ao desenvolvimento do projeto:
* **Receitas (Gonçalo Pereira) — o quê e onde:** Apoio na estruturação dos modelos Mongoose (`Recipe` e modelo mínimo `Category`), esquemas de validação com Zod, rotas REST de `/api/recipes` (`server/src/routes/recipes.routes.js`), tratamento centralizado de erros (`server/src/errors.js`), script `seed.js` idempotente e adaptação dos componentes Vue (`RecipeList.vue`, `RecipeDetail.vue`, `RecipeForm.vue` e `api.js`).
* **Receitas — como foi verificado:** Todo o código gerado foi revisto manualmente, adaptado à arquitetura do repositório e testado localmente através do `npm run seed` (executado múltiplas vezes para confirmar idempotência), pedidos HTTP às rotas `/api/recipes` e testes completos no browser (criar, persistência após reload, editar, erros de validação `400` e apagar).
* **Receitas — integração final (06/12):** com o Claude Opus 5.5 (Claude Code), pedido pelo David Moreira, a versão MongoDB das receitas foi passada para `server/src/entities/recipes/` (`model.js`, `schema.js`, `router.js`, `seed.js`, `data/recipes.json`); foram apagados o array em memória (`data.js`), o modelo provisório `Category` e as rotas antigas em `src/models/` e `src/routes/`, que não estavam montadas; o cliente das receitas passou a usar `_id` e `{ results, pages }`, e o formulário passou a escolher a categoria num `<select>`. Verificado com `npm run seed` e pedidos à API: lista paginada, pesquisa, detalhe com `category` populada, 400 por campo, 400 com categoria inexistente, 201, PUT, 204 e 404 com id inválido.
* **Categorias (Gonçalo Dias) — o quê e onde:** apoio de IA (Claude Sonnet 4.6, indicado como co-autor nos commits) nas correções do cliente (`client/src/entities/categories/`: `api.js`, `CategoryList`, `CategoryDetail`, `CategoryForm`) e nas rotas `/categories` do `client/src/router.js` (commit `d240c11`).
* **Categorias — como foi verificado:** `npm run seed` cria 14 categorias sem duplicar; pedidos às rotas: lista paginada (`?page=1` → `{ count, page, pages, results }`), detalhe por `_id` (200), id mal formado (`/abc` → 404 em JSON), POST com dados inválidos (400 com erros por campo).
* **Ingredientes (Guilherme Silva):** os commits da entidade não indicam uso de IA. Verificação: `npm run seed` cria 12 ingredientes sem duplicar; lista, detalhe por `_id` (200), `/abc` → 404 em JSON e POST com dados inválidos → 400 com erros por campo.
* **Áreas/Origens (David Moreira) — o quê e onde:** apoio de IA (Claude) no modelo Mongoose, no `seed.js`, no `data/areas.json` e no `router.js` sobre o MongoDB (`server/src/entities/areas/`), e na ligação dos ecrãs Vue à API (`client/src/entities/areas/`: `api.js`, `AreaList`, `AreaDetail`, `AreaForm`).
* **Áreas/Origens — como foi verificado:** `npm run seed` corrido duas vezes (12 áreas, sem duplicar); pedidos a todas as rotas com dados válidos e inválidos (200/201/204, 400 com erros por campo, 404 em JSON para `/abc` e ids inexistentes); teste no browser através do proxy do Vite (lista, criar + F5, editar, erro 400 no formulário, apagar). O código foi revisto e é explicado pelo autor.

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

