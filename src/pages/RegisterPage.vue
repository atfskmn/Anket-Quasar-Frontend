<template>
  <q-page class="flex flex-center bg-grey-1">
    <div class="row justify-center full-width">
      <div class="col-12 col-md-6 col-lg-4">
        <q-card class="register-card">
          <q-card-section class="text-center q-pb-none">
            <q-icon name="person_add" size="3rem" color="primary" class="q-mb-md" />
            <h4 class="text-h4 q-mb-md">Kayıt Ol</h4>
            <p class="text-grey-7">Yeni hesap oluşturarak başlayın</p>
          </q-card-section>

          <q-card-section>
            <q-form @submit="register" class="q-gutter-md">
              <q-input
                v-model="registerForm.name"
                label="Ad Soyad"
                outlined
                :rules="[val => !!val || 'Ad soyad gerekli']"
              />

              <q-input
                v-model="registerForm.email"
                label="E-posta Adresi"
                type="email"
                outlined
                :rules="[val => !!val || 'E-posta adresi gerekli', val => /.+@.+\..+/.test(val) || 'Geçerli bir e-posta adresi girin']"
              />

              <q-input
                v-model="registerForm.password"
                label="Şifre"
                type="password"
                outlined
                :rules="[val => !!val || 'Şifre gerekli', val => val.length >= 6 || 'Şifre en az 6 karakter olmalı']"
              />

              <q-input
                v-model="registerForm.password_confirmation"
                label="Şifre Tekrar"
                type="password"
                outlined
                :rules="[val => !!val || 'Şifre tekrarı gerekli', val => val === registerForm.password || 'Şifreler eşleşmiyor']"
              />

              <q-checkbox
                v-model="registerForm.terms"
                class="q-mb-md"
                :rules="[val => !!val || 'Kullanım şartlarını kabul etmelisiniz']"
              >
                <template v-slot:label>
                  <span class="text-grey-7">
                    <q-btn
                      flat
                      dense
                      color="primary"
                      label="Kullanım Şartları"
                      @click="showTerms = true"
                      class="q-pa-none"
                      style="height: auto; min-height: auto;"
                    />
                    ve
                    <q-btn
                      flat
                      dense
                      color="primary"
                      label="Gizlilik Politikası"
                      @click="showPrivacy = true"
                      class="q-pa-none"
                      style="height: auto; min-height: auto;"
                    />
                    'nı kabul ediyorum
                  </span>
                </template>
              </q-checkbox>

              <q-btn
                type="submit"
                color="primary"
                label="Kayıt Ol"
                :loading="loading"
                unelevated
                class="full-width q-mb-md"
                size="lg"
              />

              <div class="text-center">
                <span class="text-grey-7">Zaten hesabınız var mı?</span>
                <q-btn
                  flat
                  dense
                  color="primary"
                  label="Giriş Yap"
                  to="/login"
                  class="q-ml-sm"
                />
              </div>
            </q-form>
          </q-card-section>
        </q-card>
      </div>
    </div>

    <!-- Terms Dialog -->
    <q-dialog v-model="showTerms">
      <q-card style="min-width: 300px">
        <q-card-section>
          <div class="text-h6">Kullanım Şartları</div>
        </q-card-section>
        <q-card-section class="q-pt-none">
          <p>Anket Sistemi kullanım şartları burada yer alacaktır...</p>
        </q-card-section>
        <q-card-actions align="right">
          <q-btn flat label="Kapat" color="primary" v-close-popup />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <!-- Privacy Dialog -->
    <q-dialog v-model="showPrivacy">
      <q-card style="min-width: 300px">
        <q-card-section>
          <div class="text-h6">Gizlilik Politikası</div>
        </q-card-section>
        <q-card-section class="q-pt-none">
          <p>Anket Sistemi gizlilik politikası burada yer alacaktır...</p>
        </q-card-section>
        <q-card-actions align="right">
          <q-btn flat label="Kapat" color="primary" v-close-popup />
        </q-card-actions>
      </q-card>
    </q-dialog>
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
const showTerms = ref(false)
const showPrivacy = ref(false)

const registerForm = reactive({
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
  terms: false
})

const register = async () => {
  loading.value = true

  try {
    const result = await authStore.register(registerForm)

    if (result.success) {
      $q.notify({
        type: 'positive',
        message: 'Kayıt başarılı! Hoş geldiniz.',
        position: 'top'
      })

      router.push('/')
    } else {
      $q.notify({
        type: 'negative',
        message: result.error || 'Kayıt başarısız',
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
.register-card {
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}
</style>
