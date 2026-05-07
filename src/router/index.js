import { createRouter, createWebHistory } from 'vue-router'
import UserForm from '@/views/UserForm.vue'

const routes = [
  {
    path: '/',
    redirect: '/users'
  },
  {
    path: '/users',
    name: 'UserList',
    component: () => import('@/views/UserList.vue')  // 懒加载
  },
  {
    path: '/users/create',
    name: 'UserCreate',
    component: UserForm
  },
  {
    path: '/users/edit/:id',
    name: 'UserEdit',
    component: UserForm,
    props: true
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
