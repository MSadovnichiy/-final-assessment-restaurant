<template>
  <div class="cart-badge">
    <div class="cart-badge__text">
      <div>{{ itemsLabel }}</div>
      <div>на сумму {{ total.toLocaleString('ru-RU') }} ₽</div>
    </div>

    <button class="cart-badge__icon" @click="goCart" aria-label="Открыть корзину">
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <path fill="currentColor"
          d="M7 9h10l-1 10H8L7 9zm9.5-2h-11l-.7-1.4A1 1 0 0 0 3 5H2v2h1.3l2.3 4.6L5 16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-1.8l.6-6.2 1.3-2V7h-2.4l-.7-1.4A1 1 0 0 0 16.5 7z"/>
      </svg>
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useCartStore } from '../stores/cart'
import { useRouter } from 'vue-router'

const cart = useCartStore()
const { count, total } = storeToRefs(cart)
const router = useRouter()

const itemsLabel = computed(() => {
  const n = count.value || 0
  const mod10 = n % 10, mod100 = n % 100
  const word = (mod10 === 1 && mod100 !== 11) ? 'товар'
            : (mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14)) ? 'товара'
            : 'товаров'
  return `${n} ${word}`
})

const goCart = () => router.push('/cart')
</script>