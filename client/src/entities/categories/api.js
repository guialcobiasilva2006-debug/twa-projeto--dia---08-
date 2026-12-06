const BASE_URL = '/api/categories'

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
    error.errors = data.errors || null
    throw error
  }
  return data
}

export function list({ page, q } = {}) {
  const params = new URLSearchParams()
  if (page) params.set('page', page)
  if (q) params.set('q', q)
  const qs = params.toString()
  return request(qs ? `${BASE_URL}?${qs}` : BASE_URL)
}

export const get = (id) => request(`${BASE_URL}/${id}`)

export const create = (category) =>
  request(BASE_URL, { method: 'POST', body: JSON.stringify(category) })

export const update = (id, category) =>
  request(`${BASE_URL}/${id}`, { method: 'PUT', body: JSON.stringify(category) })

export const remove = (id) => request(`${BASE_URL}/${id}`, { method: 'DELETE' })
