// api.js das áreas — fala só com a NOSSA API (o proxy do Vite envia /api para o Express)
const BASE_URL = '/api/areas'

// fetch + JSON; num erro lança um Error com o estado e os erros por campo do servidor
async function request(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
  })
  if (res.status === 204) return null

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const error = new Error(data.error || `HTTP ${res.status}`)
    error.status = res.status
    error.errors = data.errors || null // { campo: 'mensagem' } nos 400
    throw error
  }
  return data
}

// com page → { count, page, pages, results }; sem page → array
export function list({ page, q, continent } = {}) {
  const params = new URLSearchParams()
  if (page) params.set('page', page)
  if (q) params.set('q', q)
  if (continent) params.set('continent', continent)
  const qs = params.toString()
  return request(qs ? `${BASE_URL}?${qs}` : BASE_URL)
}

export const get = (id) => request(`${BASE_URL}/${id}`)

export const create = (area) =>
  request(BASE_URL, { method: 'POST', body: JSON.stringify(area) })

export const update = (id, area) =>
  request(`${BASE_URL}/${id}`, { method: 'PUT', body: JSON.stringify(area) })

export const remove = (id) => request(`${BASE_URL}/${id}`, { method: 'DELETE' })
