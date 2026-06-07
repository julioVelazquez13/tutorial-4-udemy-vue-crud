<script setup>
import { computed, reactive, watch } from 'vue'

const props = defineProps({
  initialBook: {
    type: Object,
    default: () => ({
      title: '',
      author: '',
      category: '',
      year: new Date().getFullYear(),
      stock: 1
    })
  },
  buttonText: {
    type: String,
    default: 'Guardar'
  }
})

const emit = defineEmits(['submit'])

const form = reactive({ ...props.initialBook })

watch(
  () => props.initialBook,
  (book) => Object.assign(form, book),
  { deep: true }
)

const isValid = computed(() => {
  return form.title.trim() && form.author.trim() && form.category.trim() && Number(form.year) > 0 && Number(form.stock) >= 0
})

const handleSubmit = () => {
  if (!isValid.value) return

  emit('submit', {
    ...form,
    year: Number(form.year),
    stock: Number(form.stock)
  })
}
</script>

<template>
  <form class="card form" @submit.prevent="handleSubmit">
    <label>
      Título
      <input v-model.trim="form.title" type="text" placeholder="Nombre del libro" />
    </label>

    <label>
      Autor
      <input v-model.trim="form.author" type="text" placeholder="Autor" />
    </label>

    <label>
      Categoría
      <input v-model.trim="form.category" type="text" placeholder="Categoría" />
    </label>

    <label>
      Año
      <input v-model.number="form.year" type="number" min="1" />
    </label>

    <label>
      Stock
      <input v-model.number="form.stock" type="number" min="0" />
    </label>

    <p v-if="!isValid" class="error">Completa los campos obligatorios antes de guardar.</p>

    <button class="btn primary" type="submit" :disabled="!isValid">{{ buttonText }}</button>
  </form>
</template>
