<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { list } from './api.js'
import { useLoad } from '../../composables/useLoad.js'

const CONTINENTS = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania']

const route = useRoute()
const router = useRouter()
const { data, status, error, load } = useLoad(list)

// o estado da lista vive no URL: ?page=2&q=ita&continent=Europe
const page = computed(() => Number(route.query.page) || 1)
const q = ref(route.query.q || '')
const continent = ref(route.query.continent || '')

function reload() {
  load({ page: page.value, q: route.query.q, continent: route.query.continent })
}
watch(() => route.query, reload, { immediate: true })

function search() {
  router.push({ query: { page: 1, q: q.value || undefined, continent: continent.value || undefined } })
}

function goTo(p) {
  router.push({ query: { ...route.query, page: p } })
}

const areas = computed(() => data.value?.results ?? [])
const pages = computed(() => data.value?.pages ?? 1)
</script>

<template>
  <h2>Áreas Gastronómicas</h2>

  <RouterLink to="/areas/new" class="btn-new">+ Nova Área</RouterLink>

  <form class="filters" @submit.prevent="search">
    <input v-model.trim="q" placeholder="Procurar por nome…" />
    <select v-model="continent">
      <option value="">Todos os continentes</option>
      <option v-for="c in CONTINENTS" :key="c" :value="c">{{ c }}</option>
    </select>
    <button type="submit">Procurar</button>
  </form>

  <p v-if="status === 'loading'" class="status">A carregar…</p>
  <p v-else-if="status === 'error'" class="status">
    Erro: {{ error }} <button type="button" @click="reload">Tentar outra vez</button>
  </p>
  <template v-else-if="status === 'ready'">
    <p v-if="!areas.length">Nenhuma área encontrada.</p>
    <ul v-else>
      <li v-for="area in areas" :key="area._id">
        <RouterLink :to="`/areas/${area._id}`">{{ area.name }}</RouterLink>
        <span class="meta">{{ area.country }} · {{ area.continent }}</span>
      </li>
    </ul>

    <div class="pagination">
      <button :disabled="page <= 1" @click="goTo(page - 1)">Anterior</button>
      <span>página {{ page }} de {{ pages }} · {{ data.count }} áreas</span>
      <button :disabled="page >= pages" @click="goTo(page + 1)">Seguinte</button>
    </div>
  </template>
</template>

<style scoped>
ul { list-style: none; padding: 0; }
li { padding: .4rem 0; border-bottom: 1px solid #ddd; display: flex; gap: 1rem; }
.meta { color: #666; font-size: .9rem; }
.filters { display: flex; gap: .5rem; margin: .75rem 0; }
.pagination { display: flex; align-items: center; gap: 1rem; margin-top: 1rem; }
button:disabled { opacity: .4; cursor: default; }
.btn-new { display: inline-block; margin-bottom: .25rem; }
</style>
