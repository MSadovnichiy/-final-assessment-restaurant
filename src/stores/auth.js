import { defineStore } from 'pinia'
import { useCartStore } from './cart'

const USERS_KEY = 'db_users'
const AUTH_KEY = 'auth_state'

const loadUsers = () => {
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) || [] } catch { return [] }
}
const saveUsers = (users) => localStorage.setItem(USERS_KEY, JSON.stringify(users))

export const useAuthStore = defineStore('auth', {
  state: () => ({ loggedIn: false, user: null }),
  getters: { currentLogin: (s) => s.user?.login || null },
  actions: {
    _loadPersisted() {
      try {
        const raw = localStorage.getItem(AUTH_KEY)
        if (raw) {
          const data = JSON.parse(raw)
          this.loggedIn = data.loggedIn
          this.user = data.user
        }
      } catch {}
    },
    _persist() {
      localStorage.setItem(AUTH_KEY, JSON.stringify({ loggedIn: this.loggedIn, user: this.user }))
    },
    register(login, password, subscribed) {
      const users = loadUsers()
      const idx = users.findIndex(u => u.login === login)
      if (idx >= 0) users[idx] = { login, password, subscribed: !!subscribed }
      else users.push({ login, password, subscribed: !!subscribed })
      saveUsers(users)

      this.loggedIn = true
      this.user = { login, subscribed: !!subscribed }
      this._persist()

      const cart = useCartStore()
      cart.loadFor(this.user.login)
    },
    login(login, password, subscribedFlag) {
      const users = loadUsers()
      const found = users.find(u => u.login === login && u.password === password)
      if (!found) return false
      if (typeof subscribedFlag === 'boolean') { found.subscribed = !!subscribedFlag; saveUsers(users) }
      this.loggedIn = true
      this.user = { login: found.login, subscribed: !!found.subscribed }
      this._persist()
      const cart = useCartStore()
      cart.loadFor(this.user.login)
      return true
    },
    logout() { this.loggedIn = false; this.user = null; this._persist() }
  }
})

export const __init_auth_store = () => {
  const s = useAuthStore()
  s._loadPersisted()
  if (s.loggedIn && s.user?.login) {
    const cart = useCartStore()
    cart.loadFor(s.user.login)
  }
}