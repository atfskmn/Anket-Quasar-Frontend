<template>
  <q-page class="q-pa-lg">
    <div class="container">
      <div class="row justify-center">
        <div class="col-12 col-md-8 col-lg-6">
          <q-card class="q-pa-lg">
            <q-card-section>
              <div class="text-center q-mb-lg">
                <q-icon name="assignment" size="3rem" color="primary" class="q-mb-md" />
                <h4 class="text-h4">Yeni Anket Oluştur</h4>
                <p class="text-grey-7">Anket bilgilerinizi doldurarak başlayın</p>
              </div>
            </q-card-section>

            <q-card-section>
              <q-form @submit="createSurvey" class="q-gutter-md">
                <q-input
                  v-model="surveyForm.title"
                  label="Anket Başlığı *"
                  outlined
                  :rules="[val => !!val || 'Anket başlığı gerekli']"
                />

                <q-input
                  v-model="surveyForm.description"
                  label="Anket Açıklaması"
                  type="textarea"
                  outlined
                  rows="3"
                />

                <div class="row q-gutter-sm">
                  <q-input
                    v-model="surveyForm.start_date"
                    label="Başlangıç Tarihi"
                    type="date"
                    outlined
                    class="col"
                  />
                  <q-input
                    v-model="surveyForm.end_date"
                    label="Bitiş Tarihi"
                    type="date"
                    outlined
                    class="col"
                  />
                </div>

                <div class="row q-gutter-sm">
                  <q-select
                    v-model="surveyForm.is_public"
                    :options="[
                      { label: 'Herkese Açık', value: true },
                      { label: 'Sadece Benim', value: false }
                    ]"
                    label="Gizlilik Ayarı"
                    outlined
                    class="col"
                  />

                  <q-select
                    v-model="surveyForm.allow_anonymous"
                    :options="[
                      { label: 'Anonim Cevaplar', value: true },
                      { label: 'Kullanıcı Bilgileri', value: false }
                    ]"
                    label="Cevap Ayarı"
                    outlined
                    class="col"
                  />
                </div>

                <q-input
                  v-model.number="surveyForm.max_responses"
                  label="Maksimum Cevap Sayısı (İsteğe bağlı)"
                  type="number"
                  outlined
                  min="1"
                />

                <div class="q-mt-lg">
                  <q-btn
                    type="submit"
                    color="primary"
                    label="Anket Oluştur"
                    :loading="loading"
                    unelevated
                    class="full-width"
                    size="lg"
                  />
                  <q-btn
                    flat
                    label="İptal"
                    to="/"
                    class="full-width q-mt-sm"
                  />
                </div>
              </q-form>
            </q-card-section>
          </q-card>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useSurveyStore } from '../stores/surveys'

const router = useRouter()
const $q = useQuasar()
const surveyStore = useSurveyStore()

const loading = ref(false)

const surveyForm = reactive({
  title: '',
  description: '',
  start_date: '',
  end_date: '',
  is_public: true,
  allow_anonymous: false,
  max_responses: null
})

const createSurvey = async () => {
  loading.value = true

  try {
    const result = await surveyStore.createSurvey(surveyForm)

    if (result.success) {
      $q.notify({
        type: 'positive',
        message: 'Anket başarıyla oluşturuldu!',
        position: 'top'
      })

      // Anket düzenleme sayfasına yönlendir
      router.push(`/surveys/${result.survey.id}/edit`)
    } else {
      $q.notify({
        type: 'negative',
        message: result.error || 'Anket oluşturulamadı',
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
