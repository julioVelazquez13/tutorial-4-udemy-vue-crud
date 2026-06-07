import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3000/books'
})

export const getBooks = async () => {
  const response = await api.get('/')
  return response.data
}

export const getBook = async (id) => {
  const response = await api.get(`/${id}`)
  return response.data
}

export const createBook = async (book) => {
  const response = await api.post('/', book)
  return response.data
}

export const updateBook = async (id, book) => {
  const response = await api.put(`/${id}`, book)
  return response.data
}

export const deleteBook = async (id) => {
  await api.delete(`/${id}`)
}
