<template>
  <div class="auth-screen">
    <div class="auth-card" style="position:relative;">
      <h2 style = "position:absolute; left:182px; right:182px; top:36px; margin:0; text-align:center; text-transform:uppercase; font-weight:800; font-size:24px; line-height:28px; letter-spacing:.6px;">
        {{ mode === 'login' ? 'Вход' : 'Регистрация' }}
      </h2>
      <button
        @click="toggleMode"
        style="
          position:absolute; right:24px; top:18px;
          border:none; background:none; cursor:pointer; padding:0;
          font-size:14px; font-weight:600; color:#C8743A;">
        {{ mode === 'login' ? 'Зарегистрироваться' : 'У меня уже есть аккаунт' }}
      </button>
      <form
        @submit.prevent="onSubmit"
        style="display:flex; flex-direction:column; gap:12px; padding-top:88px; padding-bottom:90px;"
      >
        <div class="input">
          <input v-model.trim="login" placeholder="Логин" />
          <div v-if="attempted && loginError" class="error">Поле не должно быть пустым</div>
        </div>

        <div class="input">
          <input v-model.trim="password" type="password" placeholder="Пароль" />
          <div v-if="attempted && passwordError" class="error">Поле не должно быть пустым</div>
        </div>

        <label style="display:flex; gap:8px; align-items:center; margin-top:4px;">
          <input type="checkbox" v-model="subscribe">
          <span>
            Я согласен получать обновления на почту
          </span>
        </label>
        <button
          type="submit"
          class="btn"
          style="
            position:absolute; left:130px; right:130px; bottom:34px;
            height:44px; border-radius:10px; background:#C8743A !important;
          "
        >
          {{ mode === 'login' ? 'Войти' : 'Зарегистрироваться' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const router = useRouter()
const auth = useAuthStore()

const mode = ref('login')
const login = ref('')
const password = ref('')
const subscribe = ref(false)
const formError = ref('')
const attempted = ref(false)

const toggleMode = () => {
  mode.value = mode.value === 'login' ? 'register' : 'login'
  formError.value = ''
}

const validateLogin = (v) => {
  if (!v) return 'Поле обязательно'
  if (v.length < 4) return 'Логин должен быть не менее 4 символов'
  return ''
}
const validatePassword = (v) => {
  if (!v) return 'Поле обязательно'
  if (v.length < 4) return 'Пароль должен быть не менее 4 символов'
  return ''
}

const loginError = computed(() => validateLogin(login.value))
const passwordError = computed(() => validatePassword(password.value))

const onSubmit = () => {
  attempted.value = true
  formError.value = ''
  if (loginError.value || passwordError.value) return

  if (mode.value === 'login') {
    const ok = auth.login(login.value, password.value, subscribe.value)
    if (!ok) {
      formError.value = 'Неверные логин или пароль'
      return
    }
    router.push('/')
  } else {
    auth.register(login.value, password.value, subscribe.value)
    router.push('/')
  }
}
</script>