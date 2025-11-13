<template>
  <div class="catalog-page">
    <div class="container">
      <div class="cat-hero">
        <h1 class="cat-title">
          НАША ПРОДУКЦИЯ
        </h1>
        <div class="cat-actions">
          <CartBadge />
          <button class="btn ghost" @click="onLogout">
            Выйти
          </button>
        </div>
      </div>
      <div class="catalog-frame">
        <div class="catalog-grid">
          <ProductCard v-for="p in products" :key="p.id" :product="p" variant="dark" />
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useProductsStore } from '../stores/products'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'
import ProductCard from '../components/ProductCard.vue'
import CartBadge from '../components/CartBadge.vue'

const { products } = storeToRefs(useProductsStore())
const auth = useAuthStore()
const router = useRouter()
const onLogout = () => { auth.logout(); router.push('/auth') }
</script>