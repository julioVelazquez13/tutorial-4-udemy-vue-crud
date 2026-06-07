import { createRouter, createWebHistory } from 'vue-router'
import BookListView from '../views/BookListView.vue'
import BookCreateView from '../views/BookCreateView.vue'
import BookEditView from '../views/BookEditView.vue'

const routes = [
  { path: '/', name: 'books', component: BookListView },
  { path: '/nuevo', name: 'newBook', component: BookCreateView },
  { path: '/editar/:id', name: 'editBook', component: BookEditView, props: true }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
