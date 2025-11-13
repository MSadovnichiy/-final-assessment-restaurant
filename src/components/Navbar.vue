<template>
  <nav class="nav">
    <div class="container nav-inner">
      <router-link class="brand" to="/">Restaurant</router-link>
      <div class="toolbar">
        <CartIndicator />
        <router-link to="/cart" class="btn ghost">Открыть корзину</router-link>
        <button class="btn danger" @click="onLogout">Выйти</button>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useAuthStore } from '../stores/auth'
import CartIndicator from './CartIndicator.vue'
import { useRouter } from 'vue-router'
const auth = useAuthStore()
const router = useRouter()
const onLogout = () => {
  auth.logout()
  router.push('/auth')
}
</script>