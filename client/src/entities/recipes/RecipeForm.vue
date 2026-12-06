<script setup>
import { reactive, ref, computed, watchEffect, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { get, create, update } from './api.js'
import { list as listCategories } from '../categories/api.js'

const emit = defineEmits(['save'])
const route = useRoute()
const router = useRouter()

const isEdit = computed(() => Boolean(route.params.id))

const draft = reactive({
  strMeal: '',
  category: '',
  strArea: '',
  strMealThumb: '',
  strInstructions: '',
})

const categories = ref([]) // para o select da relação Recipe → Category
const serverErrors = ref({})
const generalError = ref('')
const loadingItem = ref(false)
const submitting = ref(false)

const clientErrors = computed(() => {
  const e = {}
  if (draft.strMeal.trim().length < 3) e.strMeal = 'O nome deve ter pelo menos 3 caracteres.'
  if (!draft.category) e.category = 'Escolhe uma categoria.'
  if (draft.strInstructions.trim().length < 10) e.strInstructions = 'As instruções devem ter pelo menos 10 caracteres.'
  return e
})

const errors = computed(() => ({
  ...clientErrors.value,
  ...serverErrors.value,
}))

const isValid = computed(() => Object.keys(clientErrors.value).length === 0)

onMounted(async () => {
  try {
    categories.value = await listCategories()
  } catch {
    categories.value = []
  }
})

async function initForm() {
  serverErrors.value = {}
  generalError.value = ''

  if (!isEdit.value) {
    draft.strMeal = ''
    draft.category = ''
    draft.strArea = ''
    draft.strMealThumb = ''
    draft.strInstructions = ''
    return
  }

  loadingItem.value = true
  try {
    const existing = await get(route.params.id)
    draft.strMeal = existing.strMeal ?? ''
    draft.category = existing.category?._id ?? existing.category ?? ''
    draft.strArea = existing.strArea ?? ''
    draft.strMealThumb = existing.strMealThumb ?? ''
    draft.strInstructions = existing.strInstructions ?? ''
  } catch (err) {
    generalError.value = err.message || 'Erro ao carregar receita.'
  } finally {
    loadingItem.value = false
  }
}

async function handleSubmit() {
  serverErrors.value = {}
  generalError.value = ''

  if (!isValid.value || submitting.value) return
  submitting.value = true

  const payload = {
    strMeal: draft.strMeal.trim(),
    category: draft.category.trim(),
    strArea: draft.strArea.trim(),
    strMealThumb: draft.strMealThumb.trim(),
    strInstructions: draft.strInstructions.trim(),
  }

  try {
    if (isEdit.value) {
      const updated = await update(route.params.id, payload)
      emit('save', updated)
      await router.push(`/recipes/${updated._id || route.params.id}`)
    } else {
      const created = await create(payload)
      emit('save', created)
      await router.push(`/recipes/${created._id}`)
    }
  } catch (err) {
    if (err.status === 400 && err.errors && typeof err.errors === 'object') {
      serverErrors.value = err.errors
    } else {
      generalError.value = err.message || 'Erro ao guardar receita.'
    }
  } finally {
    submitting.value = false
  }
}

watchEffect(() => {
  initForm()
})
</script>

<template>
  <div style="padding: 20px;">
    <h2>{{ isEdit ? 'Editar Receita' : 'Adicionar Nova Receita' }}</h2>

    <p v-if="loadingItem">A carregar receita...</p>
    <p v-if="generalError" style="color: red; font-size: 0.9rem;">{{ generalError }}</p>

    <form
      v-if="!loadingItem"
      @submit.prevent="handleSubmit"
      novalidate
      style="display: flex; flex-direction: column; gap: 10px; max-width: 400px;"
    >
      <div>
        <label>Nome da Receita: *</label><br>
        <input v-model.trim="draft.strMeal" style="width: 100%; padding: 6px;" />
        <span v-if="errors.strMeal" style="color: red; font-size: 0.85rem;">{{ errors.strMeal }}</span>
      </div>

      <div>
        <label>Categoria: *</label><br>
        <select v-model="draft.category" style="width: 100%; padding: 6px;">
          <option value="">— escolhe —</option>
          <option v-for="c in categories" :key="c._id" :value="c._id">{{ c.name }}</option>
        </select>
        <span v-if="errors.category" style="color: red; font-size: 0.85rem;">{{ errors.category }}</span>
      </div>

      <div>
        <label>Origem / Área:</label><br>
        <input v-model.trim="draft.strArea" style="width: 100%; padding: 6px;" />
        <span v-if="errors.strArea" style="color: red; font-size: 0.85rem;">{{ errors.strArea }}</span>
      </div>

      <div>
        <label>URL da Imagem:</label><br>
        <input v-model.trim="draft.strMealThumb" type="url" style="width: 100%; padding: 6px;" />
        <span v-if="errors.strMealThumb" style="color: red; font-size: 0.85rem;">{{ errors.strMealThumb }}</span>
      </div>

      <div>
        <label>Instruções: *</label><br>
        <textarea v-model.trim="draft.strInstructions" rows="4" style="width: 100%; padding: 6px;"></textarea>
        <span v-if="errors.strInstructions" style="color: red; font-size: 0.85rem;">{{ errors.strInstructions }}</span>
      </div>

      <button
        type="submit"
        :disabled="!isValid || submitting"
        style="padding: 10px; background: #42b883; color: white; border: none; border-radius: 4px; cursor: pointer;"
      >
        {{ submitting ? 'A guardar...' : (isEdit ? 'Guardar Alterações' : 'Guardar Receita') }}
      </button>
    </form>

    <p style="margin-top: 15px;">
      <RouterLink to="/recipes">Voltar à lista</RouterLink>
    </p>
  </div>
</template>