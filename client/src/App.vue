<script setup>
// Barra de navegação principal do projeto TheMealDB
</script>

<template>
  <div class="app-shell">
    <header class="topbar">
      <div class="topbar-inner">
        <RouterLink to="/" class="brand">
          TheMealDB
        </RouterLink>

        <nav class="nav-links" aria-label="Navegação principal">
          <RouterLink to="/" class="nav-link" exact-active-class="is-active">Home</RouterLink>
          <RouterLink to="/recipes" class="nav-link" active-class="is-active">Receitas</RouterLink>
          <RouterLink to="/categories" class="nav-link" active-class="is-active">Categorias</RouterLink>
          <RouterLink to="/areas" class="nav-link" active-class="is-active">Áreas/Origens</RouterLink>
          <RouterLink to="/ingredients" class="nav-link" active-class="is-active">Ingredientes</RouterLink>
        </nav>
      </div>
    </header>

    <main class="main-content">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  background-color: #f9fbfa;
  color: #1f2937;
  font-family: system-ui, -apple-system, sans-serif;
}

.topbar {
  position: sticky;
  top: 0;
  z-index: 10;
  background: linear-gradient(90deg, #243447 0%, #2f4858 100%);
  border-bottom: 3px solid #42b883;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
}

.topbar-inner {
  max-width: 1100px;
  margin: 0 auto;
  padding: 12px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.brand {
  color: #ffffff;
  text-decoration: none;
  font-weight: 700;
  font-size: 1.05rem;
  letter-spacing: 0.2px;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.nav-link {
  color: #e5edf5;
  text-decoration: none;
  padding: 7px 13px;
  border-radius: 6px;
  font-size: 0.95rem;
  font-weight: 500;
  transition: background-color 0.18s ease, color 0.18s ease;
}

.nav-link:hover {
  background-color: rgba(255, 255, 255, 0.12);
  color: #ffffff;
}

.nav-link.is-active {
  background-color: #42b883;
  color: #102a20;
  font-weight: 700;
}

.main-content {
  max-width: 1100px;
  margin: 0 auto;
  padding: 20px;
}
</style>