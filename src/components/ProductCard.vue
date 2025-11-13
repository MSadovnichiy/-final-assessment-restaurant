<template>
  <div :class="['pcard', variantClass]">
    <div class="pcard-media" @click="goToDetails" role="button" tabindex="0">
      <img src="/src/images/1.jpg"></img>
    </div>
    <div class="pcard-body">
      <div class="pcard-title">{{ product.name }}</div>
      <div class="pcard-desc">{{ product.shortDescription }}</div>

      <div class="pcard-row">
        <div class="pcard-price">{{ product.price.toLocaleString('ru-RU') }} ₽</div>

        <button v-if="!inCart" class="pcard-plus" @click="add" aria-label="Добавить в корзину">+</button>
        <button v-else class="pcard-plus active" @click="remove" aria-label="Убрать из корзины">−</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'

const props = defineProps({
  product: { type: Object, required: true },
  variant: { type: String, default: 'light' }
})

const router = useRouter()
const cart = useCartStore()

const inCart = computed(() => cart.has(props.product.id))
const add = () => cart.add(props.product.id)
const remove = () => cart.remove(props.product.id)
const goToDetails = () => router.push({ name: 'product', params: { id: props.product.id } })

const variantClass = computed(() => props.variant === 'dark' ? 'pcard--dark' : 'pcard--light')
</script>