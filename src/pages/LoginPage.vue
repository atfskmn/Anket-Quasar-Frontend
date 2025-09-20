<template>
  <q-page class="flex flex-center bg-grey-1">
    <div class="row justify-center full-width">
      <div class="col-12 col-md-6 col-lg-4">
        <q-card class="login-card">
          <q-card-section class="text-center q-pb-none">
            <q-icon name="login" size="3rem" color="primary" class="q-mb-md" />
            <h4 class="text-h4 q-mb-md">Giriş Yap</h4>
            <p class="text-grey-7">Hesabınıza giriş yaparak devam edin</p>
          </q-card-section>

          <q-card-section>
            <q-form @submit="login" class="q-gutter-md">
              <q-input
                v-model="loginForm.email"
                label="E-posta Adresi"
                type="email"
                outlined
                :rules="[val => !!val || 'E-posta adresi gerekli', val => /.+@.+\..+/.test(val) || 'Geçerli bir e-posta adresi girin']"
              />

              <q-input
                v-model="loginForm.password"
                label="Şifre"
                type="password"
                outlined
                :rules="[val => !!val || 'Şifre gerekli']"
              />

              <div class="row items-center justify-between q-mb-md">
                <q-checkbox
                  v-model="loginForm.remember"
                  label="Beni hatırla"
                />
                <q-btn
                  flat
                  dense
                  color="primary"
                  label="Şifremi unuttum"
                  to="/forgot-password"
                />
              </div>

              <q-btn
                type="submit"
                color="primary"
                label="Giriş Yap"
                :loading="loading"
                unelevated
                class="full-width q-mb-md"
                size="lg"
              />

              <div class="text-center">
                <span class="text-grey-7">Hesabınız yok mu?</span>
                <q-btn
                  flat
                  dense
                  color="primary"
                  label="Kayıt Ol"
                  to="/register"
                  class="q-ml-sm"
                />
              </div>
            </q-form>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const $q = useQuasar()
const authStore = useAuthStore()

const loading = ref(false)

const loginForm = reactive({
  email: '',
  password: '',
  remember: false
})

const login = async () => {
  loading.value = true

  try {
    const result = await authStore.login(loginForm)

    if (result.success) {
      $q.notify({
        type: 'positive',
        message: 'Giriş başarılı! Hoş geldiniz.',
        position: 'top'
      })

      router.push('/')
    } else {
      $q.notify({
        type: 'negative',
        message: result.error || 'Giriş başarısız',
        position: 'top'
      })
    }
  } catch (error) {
    $q.notify({
      type: 'negative',
      message: 'Bir hata oluştu',
      position: 'top'
    })
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-card {
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}
</style>
