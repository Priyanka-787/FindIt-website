
const API_URL = 'https://findit-website-1.onrender.com/api'

const apiRequest = async (endpoint, options = {}) => {
  let response

  try {
    response = await fetch(`${API_URL}${endpoint}`, options)
  } catch (error) {
    throw new Error(
      'Unable to connect to the server. Please check your internet connection or try again.'
    )
  }

  let data

  try {
    data = await response.json()
  } catch (error) {
    throw new Error('Invalid response from server. Please try again.')
  }

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong')
  }

  return data
}

export const registerAPI = async (userData) => {
  return apiRequest('/auth/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(userData)
  })
}

export const loginAPI = async (userData) => {
  return apiRequest('/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(userData)
  })
}

export const getAllItemsAPI = async (filters = {}) => {
  const query = new URLSearchParams()

  if (filters.type) query.append('type', filters.type)
  if (filters.search) query.append('search', filters.search)
  if (filters.category) query.append('category', filters.category)
  if (filters.page) query.append('page', filters.page)

  const queryString = query.toString()
  const endpoint = queryString
    ? `/items?${queryString}`
    : '/items'

  return apiRequest(endpoint)
}
