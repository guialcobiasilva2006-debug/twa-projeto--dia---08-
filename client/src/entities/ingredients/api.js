const BASE_URL = '/api/ingredients'

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  })

  if (res.status === 204) return null

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const error = new Error(data.error || 'Erro no pedido')
    error.status = res.status
    error.errors = data.errors || null
    throw error
  }
  return data
}

export function list(params = {}) {
  const search = new URLSearchParams()
  if (params.page) search.set('page', params.page)
  if (params.q) search.set('q', params.q)
  const qs = search.toString()
  return request(qs ? `${BASE_URL}?${qs}` : BASE_URL)
}

export function get(id) {
  return request(`${BASE_URL}/${id}`)
}

export function create(payload) {
  return request(BASE_URL, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function update(id, payload) {
  return request(`${BASE_URL}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export function remove(id) {
  return request(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  })
}
