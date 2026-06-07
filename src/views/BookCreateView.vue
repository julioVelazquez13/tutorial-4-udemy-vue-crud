<script setup>
import { useRouter } from 'vue-router'
import BookForm from '../components/BookForm.vue'
import { createBook } from '../services/bookService'

const router = useRouter()

const saveBook = async (book) => {
  await createBook(book)
  router.push('/')
}
</script>

<template>
  <section>
    <h1>Nuevo libro</h1>
    <BookForm button-text="Crear libro" @submit="saveBook" />
  </section>
</template>
