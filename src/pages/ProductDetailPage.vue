<template>
  <div class="product-page">
    <div class="container">
      <div class="pd-hero">
        <button class="back-arrow" @click="$router.push('/')">←</button>
        <div class="pd-actions">
          <CartBadge />
          <button class="btn exit" @click="logout">Выйти</button>
        </div>
      </div>

      <div class="pd-grid">
        <div class="pd-image">
          <img src="/src/images/4.jpg">
        </div>
        <div class="pd-content">
          <h1 class="pd-title">{{ product.name }}</h1>

          <p class="pd-desc">
            {{ product.fullDescription }}
          </p>

          <div class="pd-row">
            <div class="pd-price">{{ product.price.toLocaleString('ru-RU') }} ₽</div>

            <button
              v-if="!inCart"
              class="btn pd-btn"
              @click="add"
            >
              В корзину
            </button>
            <button
              v-else
              class="btn pd-btn danger"
              @click="remove"
            >
              Удалить
            </button>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductsStore } from '../stores/products'
import { useCartStore } from '../stores/cart'
import { useAuthStore } from '../stores/auth'
import CartBadge from '../components/CartBadge.vue'

const route = useRoute()
const router = useRouter()
const products = useProductsStore()
const cart = useCartStore()
const auth = useAuthStore()

const id = Number(route.params.id)
const product = computed(() => products.byId(id))

const inCart = computed(() => cart.has(id))
const add = () => cart.add(id)
const remove = () => cart.remove(id)
const logout = () => { auth.logout(); router.push('/auth') }
</script>