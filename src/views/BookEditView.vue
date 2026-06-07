<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BookForm from '../components/BookForm.vue'
import { getBook, updateBook } from '../services/bookService'

const route = useRoute()
const router = useRouter()
const book = ref(null)
const loading = ref(true)

const loadBook = async () => {
  book.value = await getBook(route.params.id)
  loading.value = false
}

const saveChanges = async (updatedBook) => {
  await updateBook(route.params.id, updatedBook)
  router.push('/')
}

onMounted(loadBook)
</script>

<template>
  <section>
    <h1>Editar libro</h1>
    <p v-if="loading">Cargando información...</p>
    <BookForm v-else :initial-book="book" button-text="Actualizar libro" @submit="saveChanges" />
  </section>
</template>
