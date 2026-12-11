
const API_URL = 'https://findit-website-1.onrender.com/api'

export const registerAPI = async (userData) => {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(userData)
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Registration failed')
  }

  return data
}

export const loginAPI = async (userData) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(userData)
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Login failed')
  }

  return data
}

export const getAllItemsAPI = async (filters = {}) => {
  const query = new URLSearchParams()

  if (filters.type) query.append('type', filters.type)
  if (filters.search) query.append('search', filters.search)
  if (filters.category) query.append('category', filters.category)
  if (filters.page) query.append('page', filters.page)

  const response = await fetch(`${API_URL}/items?${query.toString()}`)
  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch items')
  }

  return data
}
