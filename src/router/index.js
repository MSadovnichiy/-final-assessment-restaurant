import { createRouter, createWebHistory } from 'vue-router'
import AuthPage from '../pages/AuthPage.vue'
import CatalogPage from '../pages/CatalogPage.vue'
import ProductDetailPage from '../pages/ProductDetailPage.vue'
import CartPage from '../pages/CartPage.vue'
import { useAuthStore } from '../stores/auth'

const routes = [
  { path: '/auth', name: 'auth', component: AuthPage },
  { path: '/', name: 'catalog', component: CatalogPage },
  { path: '/product/:id', name: 'product', component: ProductDetailPage, props: true },
  { path: '/cart', name: 'cart', component: CartPage },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  const isAuthRoute = to.name === 'auth'
  if (!auth.loggedIn && !isAuthRoute) return { name: 'auth' }
  if (auth.loggedIn && isAuthRoute) return { name: 'catalog' }
})

export default router