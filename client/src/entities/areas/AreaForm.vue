<script setup>
import { computed, onMounted, reactive, ref, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { create, get, update } from './api.js'
import { list as listIngredients } from '../ingredients/api.js'

const CONTINENTS = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania']

const emit = defineEmits(['save'])
const route = useRoute()
const router = useRouter()

// /areas/new → criar · /areas/:id/edit → editar (o mesmo formulário)
const isEdit = computed(() => Boolean(route.params.id))

const draft = reactive({
  name: '',
  country: '',
  continent: 'Europe',
  description: '',
  signatureIngredient: '',
})

const ingredients = ref([])
const serverErrors = ref({}) // os 400 da API: { campo: 'mensagem' }
const generalError = ref('')
const submitting = ref(false)
const touched = ref(false)

// as mesmas regras do schema.js do servidor
const clientErrors = computed(() => {
  const e = {}
  if (draft.name.trim().length < 3) e.name = 'O nome da área deve ter pelo menos 3 caracteres.'
  if (draft.description.trim().length < 5) e.description = 'A descrição deve ter pelo menos 5 caracteres.'
  return e
})

// o erro do servidor aparece ao lado do campo, por cima do do browser
const errors = computed(() => ({
  ...(touched.value ? clientErrors.value : {}),
  ...serverErrors.value,
}))

onMounted(async () => {
  try {
    ingredients.value = await listIngredients()
  } catch {
    ingredients.value = []
  }
})

watchEffect(async () => {
  serverErrors.value = {}
  generalError.value = ''
  touched.value = false
  if (!isEdit.value) {
    Object.assign(draft, { name: '', country: '', continent: 'Europe', description: '', signatureIngredient: '' })
    return
  }
  try {
    const area = await get(route.params.id)
    Object.assign(draft, {
      name: area.name ?? '',
      country: area.country ?? '',
      continent: area.continent ?? 'Europe',
      description: area.description ?? '',
      signatureIngredient: area.signatureIngredient?._id ?? '',
    })
  } catch (err) {
    generalError.value = err.message
  }
})

async function onSubmit() {
  touched.value = true
  serverErrors.value = {}
  generalError.value = ''
  if (Object.keys(clientErrors.value).length || submitting.value) return

  const payload = {
    name: draft.name.trim(),
    continent: draft.continent,
    description: draft.description.trim(),
    signatureIngredient: draft.signatureIngredient || null,
  }
  if (draft.country.trim()) payload.country = draft.country.trim()

  submitting.value = true
  try {
    const saved = isEdit.value ? await update(route.params.id, payload) : await create(payload)
    emit('save', saved)
    router.push(`/areas/${saved._id}`)
  } catch (err) {
    if (err.status === 400 && err.errors) serverErrors.value = err.errors
    else generalError.value = err.message
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div>
    <RouterLink :to="isEdit ? `/areas/${route.params.id}` : '/areas'">&larr; Voltar</RouterLink>
    <h2>{{ isEdit ? 'Editar Área' : 'Nova Área Gastronómica' }}</h2>

    <p v-if="generalError" class="error">{{ generalError }}</p>

    <form novalidate @submit.prevent="onSubmit">
      <div>
        <label>
          Nome da Área:
          <input v-model="draft.name" placeholder="Ex: Portuguese" />
        </label>
        <p v-if="errors.name" class="error">{{ errors.name }}</p>
      </div>

      <div>
        <label>
          País (código de 2 letras):
          <input v-model="draft.country" placeholder="Ex: PT" />
        </label>
        <p v-if="errors.country" class="error">{{ errors.country }}</p>
      </div>

      <div>
        <label>
          Continente:
          <select v-model="draft.continent">
            <option v-for="c in CONTINENTS" :key="c" :value="c">{{ c }}</option>
          </select>
        </label>
        <p v-if="errors.continent" class="error">{{ errors.continent }}</p>
      </div>

      <div>
        <label>
          Descrição:
          <input v-model="draft.description" placeholder="Pratos tradicionais..." />
        </label>
        <p v-if="errors.description" class="error">{{ errors.description }}</p>
      </div>

      <div>
        <label>
          Ingrediente característico:
          <select v-model="draft.signatureIngredient">
            <option value="">— nenhum —</option>
            <option v-for="i in ingredients" :key="i._id" :value="i._id">{{ i.name }}</option>
          </select>
        </label>
        <p v-if="errors.signatureIngredient" class="error">{{ errors.signatureIngredient }}</p>
      </div>

      <button type="submit" :disabled="submitting">
        {{ submitting ? 'A guardar…' : 'Guardar Área' }}
      </button>
    </form>
  </div>
</template>

<style scoped>
form div { margin-bottom: .75rem; }
.error { color: #b00020; font-size: .9rem; margin: .25rem 0 0; }
</style>
