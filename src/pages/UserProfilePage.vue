<template>
  <q-page class="q-pa-lg">
    <div class="container">
      <div class="row q-mb-lg">
        <div class="col">
          <h4 class="text-h4">Profil Ayarları</h4>
          <p class="text-grey-7">Hesap bilgilerinizi yönetin</p>
        </div>
      </div>

      <div class="row q-gutter-lg">
        <!-- Profile Information -->
        <div class="col-12 col-md-8">
          <q-card>
            <q-card-section>
              <h5 class="text-h6 q-mb-md">Kişisel Bilgiler</h5>

              <q-form @submit="updateProfile" class="q-gutter-md">
                <q-input
                  v-model="profileForm.name"
                  label="Ad Soyad"
                  outlined
                  :rules="[val => !!val || 'Ad soyad gerekli']"
                />

                <q-input
                  v-model="profileForm.email"
                  label="E-posta Adresi"
                  type="email"
                  outlined
                  :rules="[val => !!val || 'E-posta adresi gerekli', val => /.+@.+\..+/.test(val) || 'Geçerli bir e-posta adresi girin']"
                />

                <q-input
                  v-model="profileForm.phone"
                  label="Telefon Numarası"
                  outlined
                  placeholder="5xxxxxxxxx"
                />

                <div class="q-mt-lg">
                  <q-btn
                    type="submit"
                    color="primary"
                    label="Kaydet"
                    :loading="updating"
                    unelevated
                    class="q-mr-sm"
                  />
                  <q-btn
                    flat
                    label="İptal"
                    @click="resetProfileForm"
                  />
                </div>
              </q-form>
            </q-card-section>
          </q-card>
        </div>

        <!-- Profile Actions -->
        <div class="col-12 col-md-4">
          <q-card>
            <q-card-section>
              <h6 class="text-h6 q-mb-md">Hesap İşlemleri</h6>

              <q-list>
                <q-item clickable @click="changePassword = true">
                  <q-item-section avatar>
                    <q-icon name="lock" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label>Şifre Değiştir</q-item-label>
                    <q-item-label caption>Hesap güvenliği için</q-item-label>
                  </q-item-section>
                </q-item>

                <q-item clickable @click="showNotificationSettings = true">
                  <q-item-section avatar>
                    <q-icon name="notifications" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label>Bildirim Ayarları</q-item-label>
                    <q-item-label caption>E-posta ve bildirimler</q-item-label>
                  </q-item-section>
                </q-item>

                <q-separator class="q-my-md" />

                <q-item clickable @click="exportData = true">
                  <q-item-section avatar>
                    <q-icon name="download" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label>Veri İndir</q-item-label>
                    <q-item-label caption>Kişisel verilerinizi indirin</q-item-label>
                  </q-item-section>
                </q-item>

                <q-item clickable @click="deleteAccount = true" class="text-negative">
                  <q-item-section avatar>
                    <q-icon name="delete" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label>Hesabı Sil</q-item-label>
                    <q-item-label caption>Kalıcı işlem</q-item-label>
                  </q-item-section>
                </q-item>
              </q-list>
            </q-card-section>
          </q-card>

          <!-- Account Stats -->
          <q-card class="q-mt-md">
            <q-card-section>
              <h6 class="text-h6 q-mb-md">İstatistikler</h6>

              <div class="text-center q-mb-md">
                <div class="text-h5 text-weight-bold text-primary">
                  {{ surveyStore.surveys.length }}
                </div>
                <div class="text-caption text-grey-7">Oluşturulan Anket</div>
              </div>

              <q-separator class="q-mb-md" />

              <div class="row text-center">
                <div class="col-6">
                  <div class="text-h6 text-weight-bold">{{ activeSurveys.length }}</div>
                  <div class="text-caption text-grey-7">Aktif</div>
                </div>
                <div class="col-6">
                  <div class="text-h6 text-weight-bold">{{ completedSurveys.length }}</div>
                  <div class="text-caption text-grey-7">Tamamlandı</div>
                </div>
              </div>
            </q-card-section>
          </q-card>
        </div>
      </div>

      <!-- Change Password Dialog -->
      <q-dialog v-model="changePassword">
        <q-card style="min-width: 400px">
          <q-card-section>
            <div class="text-h6">Şifre Değiştir</div>
          </q-card-section>
          <q-card-section>
            <q-form @submit="updatePassword" class="q-gutter-md">
              <q-input
                v-model="passwordForm.current_password"
                label="Mevcut Şifre"
                type="password"
                outlined
                :rules="[val => !!val || 'Mevcut şifre gerekli']"
              />

              <q-input
                v-model="passwordForm.password"
                label="Yeni Şifre"
                type="password"
                outlined
                :rules="[val => !!val || 'Yeni şifre gerekli', val => val.length >= 6 || 'Şifre en az 6 karakter olmalı']"
              />

              <q-input
                v-model="passwordForm.password_confirmation"
                label="Yeni Şifre Tekrar"
                type="password"
                outlined
                :rules="[val => !!val || 'Şifre tekrarı gerekli', val => val === passwordForm.password || 'Şifreler eşleşmiyor']"
              />

              <div class="q-mt-lg">
                <q-btn
                  type="submit"
                  color="primary"
                  label="Şifreyi Güncelle"
                  :loading="updatingPassword"
                  unelevated
                />
                <q-btn
                  flat
                  label="İptal"
                  @click="closePasswordDialog"
                  class="q-ml-sm"
                />
              </div>
            </q-form>
          </q-card-section>
        </q-card>
      </q-dialog>

      <!-- Notification Settings Dialog -->
      <q-dialog v-model="showNotificationSettings">
        <q-card style="min-width: 400px">
          <q-card-section>
            <div class="text-h6">Bildirim Ayarları</div>
          </q-card-section>
          <q-card-section>
            <q-list>
              <q-item>
                <q-item-section avatar>
                  <q-checkbox v-model="notificationSettings.email_survey_results" />
                </q-item-section>
                <q-item-section>
                  <q-item-label>Anket sonuçları için e-posta</q-item-label>
                  <q-item-label caption>Anketleriniz tamamlandığında bilgilendiril</q-item-label>
                </q-item-section>
              </q-item>

              <q-item>
                <q-item-section avatar>
                  <q-checkbox v-model="notificationSettings.email_new_responses" />
                </q-item-section>
                <q-item-section>
                  <q-item-label>Yeni cevaplar için e-posta</q-item-label>
                  <q-item-label caption>Anketlerinize yeni cevap geldiğinde</q-item-label>
                </q-item-section>
              </q-item>

              <q-item>
                <q-item-section avatar>
                  <q-checkbox v-model="notificationSettings.push_notifications" />
                </q-item-section>
                <q-item-section>
                  <q-item-label>Push Bildirimleri</q-item-label>
                  <q-item-label caption>Tarayıcı bildirimleri</q-item-label>
                </q-item-section>
              </q-item>
            </q-list>

            <div class="q-mt-lg">
              <q-btn
                color="primary"
                label="Ayarları Kaydet"
                @click="saveNotificationSettings"
                unelevated
                class="q-mr-sm"
              />
              <q-btn
                flat
                label="İptal"
                @click="showNotificationSettings = false"
              />
            </div>
          </q-card-section>
        </q-card>
      </q-dialog>

      <!-- Delete Account Dialog -->
      <q-dialog v-model="deleteAccount">
        <q-card style="min-width: 400px">
          <q-card-section class="row items-center">
            <q-avatar icon="delete" color="negative" text-color="white" />
            <span class="q-ml-sm text-h6">Hesabı Sil</span>
          </q-card-section>
          <q-card-section class="q-pt-none">
            <p class="q-mb-md">
              Hesabınızı silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.
            </p>
            <p class="text-negative q-mb-md">
              <strong>Dikkat:</strong> Tüm anketleriniz ve verileriniz kalıcı olarak silinecektir.
            </p>

            <q-input
              v-model="deleteConfirmation"
              label="Hesabı silmek için 'SIL' yazın"
              outlined
              :rules="[val => val === 'SIL' || 'Doğrulama için \'SIL\' yazmalısınız']"
            />
          </q-card-section>
          <q-card-actions align="right">
            <q-btn
              flat
              label="İptal"
              @click="deleteAccount = false; deleteConfirmation = ''"
            />
            <q-btn
              color="negative"
              label="Hesabı Sil"
              @click="confirmDeleteAccount"
              :loading="deletingAccount"
              unelevated
            />
          </q-card-actions>
        </q-card>
      </q-dialog>
    </div>
  </q-page>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useQuasar } from 'quasar'
import { useAuthStore } from '../stores/auth'
import { useSurveyStore } from '../stores/surveys'

const $q = useQuasar()
const authStore = useAuthStore()
const surveyStore = useSurveyStore()

const updating = ref(false)
const updatingPassword = ref(false)
const deletingAccount = ref(false)
const changePassword = ref(false)
const showNotificationSettings = ref(false)
const deleteAccount = ref(false)
const deleteConfirmation = ref('')
const exportData = ref(false)

const profileForm = reactive({
  name: authStore.user?.name || '',
  email: authStore.user?.email || '',
  phone: ''
})

const passwordForm = reactive({
  current_password: '',
  password: '',
  password_confirmation: ''
})

const notificationSettings = reactive({
  email_survey_results: true,
  email_new_responses: true,
  push_notifications: false
})

const activeSurveys = computed(() =>
  surveyStore.surveys.filter(survey => survey.is_active)
)

const completedSurveys = computed(() =>
  surveyStore.surveys.filter(survey => !survey.is_active)
)

const updateProfile = async () => {
  updating.value = true

  try {
    // API call to update profile
    $q.notify({
      type: 'positive',
      message: 'Profil güncellendi!',
      position: 'top'
    })
  } catch (error) {
    $q.notify({
      type: 'negative',
      message: 'Profil güncellenemedi',
      position: 'top'
    })
  } finally {
    updating.value = false
  }
}

const resetProfileForm = () => {
  profileForm.name = authStore.user?.name || ''
  profileForm.email = authStore.user?.email || ''
  profileForm.phone = ''
}

const updatePassword = async () => {
  updatingPassword.value = true

  try {
    // API call to update password
    $q.notify({
      type: 'positive',
      message: 'Şifre güncellendi!',
      position: 'top'
    })
    closePasswordDialog()
  } catch (error) {
    $q.notify({
      type: 'negative',
      message: 'Şifre güncellenemedi',
      position: 'top'
    })
  } finally {
    updatingPassword.value = false
  }
}

const closePasswordDialog = () => {
  changePassword.value = false
  passwordForm.current_password = ''
  passwordForm.password = ''
  passwordForm.password_confirmation = ''
}

const saveNotificationSettings = () => {
  $q.notify({
    type: 'positive',
    message: 'Bildirim ayarları kaydedildi!',
    position: 'top'
  })
  showNotificationSettings.value = false
}

const confirmDeleteAccount = async () => {
  if (deleteConfirmation.value !== 'SIL') {
    return
  }

  deletingAccount.value = true

  try {
    // API call to delete account
    await authStore.logout()
    $q.notify({
      type: 'positive',
      message: 'Hesabınız silindi',
      position: 'top'
    })
  } catch (error) {
    $q.notify({
      type: 'negative',
      message: 'Hesap silinemedi',
      position: 'top'
    })
  } finally {
    deletingAccount.value = false
    deleteAccount.value = false
    deleteConfirmation.value = ''
  }
}

onMounted(() => {
  // Fetch user profile data if needed
})
</script>

<style scoped>
.q-item {
  border-radius: 8px;
  margin-bottom: 4px;
}

.q-item:hover {
  background-color: rgba(0,0,0,0.04);
}
</style>
