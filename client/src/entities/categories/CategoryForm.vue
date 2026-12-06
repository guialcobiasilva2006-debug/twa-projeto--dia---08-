<script setup>
import { computed, reactive, ref, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { create, get, update } from './api.js'

const emit = defineEmits(['save'])
const route = useRoute()
const router = useRouter()

const isEdit = computed(() => Boolean(route.params.id))

const draft = reactive({ name: '', description: '', thumb: '' })
const serverErrors = ref({})
const generalError = ref('')
const submitting = ref(false)
const touched = ref(false)

const clientErrors = computed(() => {
  const e = {}
  if (draft.name.trim().length < 2) e.name = 'O nome deve ter pelo menos 2 caracteres.'
  return e
})

const errors = computed(() => ({
  ...(touched.value ? clientErrors.value : {}),
  ...serverErrors.value,
}))

watchEffect(async () => {
  serverErrors.value = {}
  generalError.value = ''
  touched.value = false
  if (!isEdit.value) {
    Object.assign(draft, { name: '', description: '', thumb: '' })
    return
  }
  try {
    const cat = await get(route.params.id)
    Object.assign(draft, { name: cat.name ?? '', description: cat.description ?? '', thumb: cat.thumb ?? '' })
  } catch (err) {
    generalError.value = err.message
  }
})

async function onSubmit() {
  touched.value = true
  serverErrors.value = {}
  generalError.value = ''
  if (Object.keys(clientErrors.value).length || submitting.value) return

  const payload = { name: draft.name.trim(), description: draft.description.trim(), thumb: draft.thumb.trim() }

  submitting.value = true
  try {
    const saved = isEdit.value ? await update(route.params.id, payload) : await create(payload)
    emit('save', saved)
    router.push(`/categories/${saved._id}`)
  } catch (err) {
    if (err.status === 400 && err.errors) serverErrors.value = err.errors
    else generalError.value = err.message
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <RouterLink :to="isEdit ? `/categories/${route.params.id}` : '/categories'">&larr; Voltar</RouterLink>
  <h2>{{ isEdit ? 'Editar Categoria' : 'Nova Categoria' }}</h2>

  <p v-if="generalError" class="error">{{ generalError }}</p>

  <form class="form" novalidate @submit.prevent="onSubmit">
    <div>
      <label>Nome *<input v-model="draft.name" placeholder="ex: Marisco" /></label>
      <p v-if="errors.name" class="error">{{ errors.name }}</p>
    </div>
    <div>
      <label>Descrição<textarea v-model="draft.description" rows="4" placeholder="Descrição da categoria…" /></label>
      <p v-if="errors.description" class="error">{{ errors.description }}</p>
    </div>
    <div>
      <label>URL da imagem<input v-model="draft.thumb" type="url" placeholder="https://…" /></label>
      <p v-if="errors.thumb" class="error">{{ errors.thumb }}</p>
    </div>
    <button type="submit" :disabled="submitting">
      {{ submitting ? 'A guardar…' : 'Guardar' }}
    </button>
  </form>
</template>

<style scoped>
.form { display: flex; flex-direction: column; gap: .75rem; max-width: 480px; margin-top: .75rem; }
.form div { display: flex; flex-direction: column; gap: .25rem; }
label { font-weight: 600; font-size: .9rem; display: flex; flex-direction: column; gap: .3rem; }
input, textarea { font-weight: 400; padding: .5rem; border: 1px solid #ccc; border-radius: 4px; font-size: 1rem; }
.error { color: #c00; font-size: .85rem; margin: 0; }
button { padding: .5rem 1.2rem; cursor: pointer; align-self: flex-start; }
</style>
