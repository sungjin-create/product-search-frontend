export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

async function request(path, options = {}) {
  const { headers = {}, ...restOptions } = options

  const response = await fetch(`${API_BASE_URL}${path}`, {
    credentials: 'include',
    ...restOptions,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
  })

  const text = await response.text()
  let data = null

  try {
    data = text ? JSON.parse(text) : null
  } catch {
    data = text || null
  }

  if (!response.ok) {
    throw new Error(data?.message || 'API 요청 중 오류가 발생했습니다.')
  }

  return data
}

export function loginUser(credentials) {
  return request('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  })
}

export function registerUser(userInfo) {
  return request('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(userInfo),
  })
}

export function logoutUser() {
  return request('/api/auth/logout', {
    method: 'POST',
  })
}

export function getProducts(page = 0, size = 10) {
  return request(`/api/prod?page=${page}&size=${size}`, {
    method: 'GET',
  })
}

export function createDummyProducts(count) {
  return request('/api/prod/dummy', {
    method: 'POST',
    body: JSON.stringify({ count }),
  })
}

export function searchProducts(query) {
  return request(`/api/prod/search?keyword=${encodeURIComponent(query)}`, {
    method: 'GET',
  })
}
