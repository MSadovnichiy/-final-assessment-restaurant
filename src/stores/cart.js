import { defineStore } from 'pinia'
import { useProductsStore } from './products'
import { useAuthStore } from './auth'

export const useCartStore = defineStore('cart', {
  state: () => ({ byId: {}, loadedFor: null }),
  getters: {
    ids: (s) => Object.keys(s.byId).map(Number),
    items() {
      const products = useProductsStore()
      return this.ids.map(id => products.byId(id)).filter(Boolean)
    },
    count: (s) => Object.keys(s.byId).length,
    total() { return this.items.reduce((sum, p) => sum + (p?.price || 0), 0) }
  },
  actions: {
    _keyFor(login) { return `cart_${login || 'guest'}` },
    loadFor(login) {
      try {
        const raw = localStorage.getItem(this._keyFor(login))
        this.byId = raw ? JSON.parse(raw) : {}
        this.loadedFor = login || null
      } catch { this.byId = {}; this.loadedFor = login || null }
    },
    _persist() {
      const auth = useAuthStore()
      localStorage.setItem(this._keyFor(auth.currentLogin), JSON.stringify(this.byId))
    },
    add(id) { if (!this.byId[id]) { this.byId[id] = true; this._persist() } },
    remove(id) { if (this.byId[id]) { delete this.byId[id]; this._persist() } },
    has(id) { return !!this.byId[id] },
    clear() { this.byId = {}; this._persist() }
  }
})