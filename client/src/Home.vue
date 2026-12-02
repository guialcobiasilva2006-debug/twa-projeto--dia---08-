<script setup>
// Página inicial do projeto TWA
</script>

<template>
  <div style="max-width: 960px; margin: 0 auto; padding: 24px 20px; font-family: system-ui, -apple-system, sans-serif;">
    <h1 style="margin: 0 0 8px 0; font-size: 2rem;">Projeto TWA</h1>
    <p style="margin: 0 0 16px 0; color: #555;">
      Plataforma Web full-stack para exploração e gestão de receitas, ingredientes, categorias e origens gastronómicas - <strong>TheMealDB</strong>
    </p>
    <hr style="border: none; border-top: 2px solid #42b883; margin-bottom: 24px;" />

    <h2 style="margin: 0 0 10px 0;">Sobre a Aplicação</h2>
    <p style="margin: 0 0 24px 0; line-height: 1.6; color: #222;">
      Este projeto foi desenvolvido pelo nosso grupo na disciplina de Tecnologias Web Avançadas. A aplicação permite catalogar, pesquisar e gerir receitas culinárias, ingredientes, categorias e áreas de origem, evoluindo do consumo da API pública do <strong>TheMealDB</strong> (M1) para uma arquitetura full-stack com API REST própria em <strong>Node.js, Express e MongoDB</strong> (M2).
    </p>

    <h2 style="margin: 0 0 12px 0;">Ficha Técnica do Grupo</h2>
    <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; background: #fff;">
      <thead>
        <tr style="background-color: #4ea878; color: #fff; text-align: left;">
          <th style="padding: 12px 14px;">Nome do Aluno</th>
          <th style="padding: 12px 14px;">Número</th>
          <th style="padding: 12px 14px;">Entidade Atribuída</th>
          <th style="padding: 12px 14px;">Endpoint API</th>
        </tr>
      </thead>
      <tbody>
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 12px 14px;">Gonçalo Pereira</td>
          <td style="padding: 12px 14px;">a22403631</td>
          <td style="padding: 12px 14px;">Receita (Recipe)</td>
          <td style="padding: 12px 14px;"><code>/api/recipes</code></td>
        </tr>
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 12px 14px;">Guilherme Silva</td>
          <td style="padding: 12px 14px;">a22403214</td>
          <td style="padding: 12px 14px;">Ingrediente (Ingredient)</td>
          <td style="padding: 12px 14px;"><code>/list.php?i=list &amp; /filter.php?i=</code></td>
        </tr>
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 12px 14px;">Gonçalo Dias</td>
          <td style="padding: 12px 14px;">a22404774</td>
          <td style="padding: 12px 14px;">Categoria (Category)</td>
          <td style="padding: 12px 14px;"><code>/categories.php &amp; /filter.php?c=</code></td>
        </tr>
        <tr>
          <td style="padding: 12px 14px;">David Moreira</td>
          <td style="padding: 12px 14px;">a22408312</td>
          <td style="padding: 12px 14px;">Área / Origem (Area)</td>
          <td style="padding: 12px 14px;"><code>/list.php?a=list &amp; /filter.php?a=</code></td>
        </tr>
      </tbody>
    </table>

    <h2 style="margin: 0 0 8px 0;">Explorar Entidades</h2>
    <p style="margin: 0 0 14px 0; color: #444;">
      Utiliza os botões abaixo ou o menu superior para aceder às secções do catálogo:
    </p>

    <div style="display: flex; gap: 10px; flex-wrap: wrap;">
      <RouterLink
        to="/recipes"
        style="padding: 10px 16px; background: #35495e; color: #fff; text-decoration: none; border-radius: 6px; font-weight: 500;"
      >
        Ver Receitas
      </RouterLink>
      <RouterLink
        to="/categories"
        style="padding: 10px 16px; background: #35495e; color: #fff; text-decoration: none; border-radius: 6px; font-weight: 500;"
      >
        Ver Categorias
      </RouterLink>
      <RouterLink
        to="/areas"
        style="padding: 10px 16px; background: #35495e; color: #fff; text-decoration: none; border-radius: 6px; font-weight: 500;"
      >
        Ver Áreas/Origens
      </RouterLink>
      <RouterLink
        to="/ingredients"
        style="padding: 10px 16px; background: #35495e; color: #fff; text-decoration: none; border-radius: 6px; font-weight: 500;"
      >
        Ver Ingredientes
      </RouterLink>
    </div>
  </div>
</template>