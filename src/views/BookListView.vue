<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { deleteBook, getBooks } from '../services/bookService'

const books = ref([])
const loading = ref(false)
const search = ref('')

const filteredBooks = computed(() => {
  const term = search.value.toLowerCase().trim()
  if (!term) return books.value

  return books.value.filter((book) => {
    return (
      book.title.toLowerCase().includes(term) ||
      book.author.toLowerCase().includes(term) ||
      book.category.toLowerCase().includes(term)
    )
  })
})

const loadBooks = async () => {
  loading.value = true
  books.value = await getBooks()
  loading.value = false
}

const removeBook = async (book) => {
  if (!confirm(`¿Eliminar "${book.title}"?`)) return
  await deleteBook(book.id)
  books.value = books.value.filter((item) => item.id !== book.id)
}

onMounted(loadBooks)
</script>

<template>
  <section>
    <div class="page-title">
      <h1>Inventario de libros</h1>
      <RouterLink class="btn primary" to="/nuevo">Nuevo libro</RouterLink>
    </div>

    <input v-model="search" class="search" type="text" placeholder="Buscar por título, autor o categoría" />

    <p v-if="loading">Cargando libros...</p>

    <div v-else class="card">
      <p v-if="filteredBooks.length === 0" class="empty">No hay libros para mostrar.</p>

      <table v-else>
        <thead>
          <tr>
            <th>Título</th>
            <th>Autor</th>
            <th>Categoría</th>
            <th>Año</th>
            <th>Stock</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="book in filteredBooks" :key="book.id">
            <td>{{ book.title }}</td>
            <td>{{ book.author }}</td>
            <td>{{ book.category }}</td>
            <td>{{ book.year }}</td>
            <td>{{ book.stock }}</td>
            <td class="actions">
              <RouterLink class="btn" :to="`/editar/${book.id}`">Editar</RouterLink>
              <button class="btn danger" @click="removeBook(book)">Eliminar</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
