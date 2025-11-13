<template>
  <div class="cart-page">
    <div class="container cart-container">
      <div class="cart-hero">
        <div class="cart-left">
          <button class="back-arrow" @click="$router.push('/')">←</button>
          <h1 class="cart-title">
            КОРЗИНА С ВЫБРАННЫМИ ТОВАРАМИ
          </h1>
        </div>
        <button class="btn exit" @click="logout">Выйти</button>
      </div>

      <div class="cart-list">
        <div v-for="p in items" :key="p.id" class="cart-item">
          <div class="cart-img">
            <img src="/src/images/7.jpg">
          </div>

          <router-link
            :to="{ name: 'product', params: { id: p.id } }"
            class="cart-name"
          >{{ p.name }}</router-link>

          <div class="cart-price">{{ p.price.toLocaleString('ru-RU') }} ₽</div>

          <button class="cart-remove" @click="remove(p.id)" aria-label="Удалить из корзины">
            ✕
          </button>
        </div>
      </div>

      <div class="cart-footer">
        <div class="cart-total">ЗАКАЗ НА СУММУ: <span>{{ total.toLocaleString('ru-RU') }} ₽</span></div>
        <button class="btn order-btn" :disabled="items.length===0" @click="checkout">Оформить заказ</button>
      </div>

    </div>
  </div>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useCartStore } from '../stores/cart'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const cart = useCartStore()
const { items, total } = storeToRefs(cart)
const router = useRouter()
const auth = useAuthStore()

const remove = (id) => cart.remove(id)
const checkout = () => {
  if (!items.value.length) return
  alert('Заказ оформлен! Спасибо.')
  cart.clear()
  router.push('/')
}
const logout = () => { auth.logout(); router.push('/auth') }
</script>