<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { list } from './api.js'
import { useLoad } from '../../composables/useLoad.js'

const route = useRoute()
const router = useRouter()
const { data, status, error, load } = useLoad(list)

const page = computed(() => Number(route.query.page) || 1)
const q = ref(route.query.q || '')

function reload() {
  load({ page: page.value, q: route.query.q })
}
watch(() => route.query, reload, { immediate: true })

function search() {
  router.push({ query: { page: 1, q: q.value || undefined } })
}

function goTo(p) {
  router.push({ query: { ...route.query, page: p } })
}

const categories = computed(() => data.value?.results ?? data.value ?? [])
const pages = computed(() => data.value?.pages ?? 1)
</script>

<template>
  <h2>Categorias</h2>

  <RouterLink to="/categories/new" class="btn-new">+ Nova Categoria</RouterLink>

  <form class="filters" @submit.prevent="search">
    <input v-model.trim="q" placeholder="Procurar por nome…" />
    <button type="submit">Procurar</button>
  </form>

  <p v-if="status === 'loading'" class="status">A carregar…</p>
  <p v-else-if="status === 'error'" class="status">
    Erro: {{ error }} <button type="button" @click="reload">Tentar outra vez</button>
  </p>
  <template v-else-if="status === 'ready'">
    <p v-if="!categories.length">Nenhuma categoria encontrada.</p>
    <ul v-else>
      <li v-for="cat in categories" :key="cat._id">
        <RouterLink :to="`/categories/${cat._id}`">
          <img v-if="cat.thumb" :src="cat.thumb" :alt="cat.name" width="40" />
          {{ cat.name }}
        </RouterLink>
      </li>
    </ul>

    <div v-if="data?.pages" class="pagination">
      <button :disabled="page <= 1" @click="goTo(page - 1)">Anterior</button>
      <span>página {{ page }} de {{ pages }} · {{ data.count }} categorias</span>
      <button :disabled="page >= pages" @click="goTo(page + 1)">Seguinte</button>
    </div>
  </template>
</template>

<style scoped>
ul { list-style: none; padding: 0; }
li { padding: .4rem 0; border-bottom: 1px solid #ddd; display: flex; align-items: center; gap: .5rem; }
img { border-radius: 4px; }
.filters { display: flex; gap: .5rem; margin: .75rem 0; }
.pagination { display: flex; align-items: center; gap: 1rem; margin-top: 1rem; }
button:disabled { opacity: .4; cursor: default; }
.btn-new { display: inline-block; margin-bottom: .25rem; }
</style>
