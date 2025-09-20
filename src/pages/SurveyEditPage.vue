<template>
  <q-page class="q-pa-lg">
    <div class="container">
      <div class="row q-mb-lg">
        <div class="col">
          <h4 class="text-h4">Anket Düzenle</h4>
          <p class="text-grey-7">Anket bilgilerini düzenleyin</p>
        </div>
        <div class="col-auto">
          <q-btn
            color="primary"
            icon="add"
            label="Soru Ekle"
            unelevated
            @click="addQuestion = true"
          />
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="text-center q-py-xl">
        <q-spinner color="primary" size="3em" />
        <p class="q-mt-md text-grey-7">Anket yükleniyor...</p>
      </div>

      <!-- Survey Form -->
      <div v-else-if="survey">
        <q-card class="q-mb-lg">
          <q-card-section>
            <h5 class="text-h6 q-mb-md">Anket Bilgileri</h5>

            <q-form @submit="updateSurvey" class="q-gutter-md">
              <q-input
                v-model="survey.title"
                label="Anket Başlığı"
                outlined
                :rules="[val => !!val || 'Anket başlığı gerekli']"
              />

              <q-input
                v-model="survey.description"
                label="Anket Açıklaması"
                type="textarea"
                outlined
                rows="3"
              />

              <div class="row q-gutter-sm">
                <q-input
                  v-model="survey.start_date"
                  label="Başlangıç Tarihi"
                  type="date"
                  outlined
                  class="col"
                />
                <q-input
                  v-model="survey.end_date"
                  label="Bitiş Tarihi"
                  type="date"
                  outlined
                  class="col"
                />
              </div>

              <div class="row q-gutter-sm">
                <q-select
                  v-model="survey.is_public"
                  :options="[
                    { label: 'Herkese Açık', value: true },
                    { label: 'Sadece Benim', value: false }
                  ]"
                  label="Gizlilik Ayarı"
                  outlined
                  class="col"
                />

                <q-select
                  v-model="survey.allow_anonymous"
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
                v-model.number="survey.max_responses"
                label="Maksimum Cevap Sayısı (İsteğe bağlı)"
                type="number"
                outlined
                min="1"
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
                  to="/user/surveys"
                />
              </div>
            </q-form>
          </q-card-section>
        </q-card>

        <!-- Questions Section -->
        <q-card>
          <q-card-section>
            <div class="row items-center q-mb-md">
              <div class="col">
                <h5 class="text-h6 q-ma-none">Sorular ({{ survey.questions?.length || 0 }})</h5>
              </div>
              <div class="col-auto">
                <q-btn
                  color="primary"
                  icon="add"
                  label="Soru Ekle"
                  unelevated
                  @click="addQuestion = true"
                />
              </div>
            </div>

            <!-- Questions List -->
            <div v-if="survey.questions && survey.questions.length > 0">
              <q-card
                v-for="(question, index) in survey.questions"
                :key="question.id"
                class="question-card q-mb-md"
              >
                <q-card-section>
                  <div class="row items-center">
                    <div class="col">
                      <div class="text-h6 q-mb-sm">
                        {{ index + 1 }}. {{ question.question_text }}
                      </div>
                      <q-chip
                        :color="getQuestionTypeColor(question.question_type)"
                        size="sm"
                        class="q-mr-sm"
                      >
                        {{ getQuestionTypeLabel(question.question_type) }}
                      </q-chip>
                      <q-chip
                        v-if="question.is_required"
                        color="orange"
                        size="sm"
                      >
                        Zorunlu
                      </q-chip>
                    </div>
                    <div class="col-auto">
                      <q-btn
                        flat
                        round
                        icon="edit"
                        color="primary"
                        @click="editQuestion(question)"
                      />
                      <q-btn
                        flat
                        round
                        icon="delete"
                        color="negative"
                        @click="deleteQuestion(question)"
                      />
                    </div>
                  </div>
                </q-card-section>
              </q-card>
            </div>

            <!-- Empty Questions -->
            <div v-else class="text-center q-py-xl">
              <q-icon name="help" size="5rem" color="grey-4" class="q-mb-lg" />
              <h6 class="text-grey-6 q-mb-md">Henüz soru eklenmemiş</h6>
              <p class="text-grey-7">İlk sorunuzu eklemek için "Soru Ekle" butonuna tıklayın</p>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Add Question Dialog -->
      <q-dialog v-model="addQuestion">
        <q-card style="min-width: 400px">
          <q-card-section>
            <div class="text-h6">Soru Ekle</div>
          </q-card-section>
          <q-card-section>
            <q-form @submit="saveQuestion" class="q-gutter-md">
              <q-input
                v-model="questionForm.question_text"
                label="Soru Metni"
                outlined
                :rules="[val => !!val || 'Soru metni gerekli']"
              />

              <q-select
                v-model="questionForm.question_type"
                :options="questionTypeOptions"
                label="Soru Tipi"
                outlined
                :rules="[val => !!val || 'Soru tipi seçin']"
              />

              <q-checkbox
                v-model="questionForm.is_required"
                label="Bu soru zorunlu"
              />

              <div class="q-mt-lg">
                <q-btn
                  type="submit"
                  color="primary"
                  label="Kaydet"
                  :loading="savingQuestion"
                  unelevated
                />
                <q-btn
                  flat
                  label="İptal"
                  @click="closeQuestionDialog"
                  class="q-ml-sm"
                />
              </div>
            </q-form>
          </q-card-section>
        </q-card>
      </q-dialog>
    </div>
  </q-page>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useSurveyStore } from '../stores/surveys'

const route = useRoute()
const router = useRouter()
const $q = useQuasar()
const surveyStore = useSurveyStore()

const loading = ref(false)
const updating = ref(false)
const addQuestion = ref(false)
const savingQuestion = ref(false)
const survey = ref(null)

const questionForm = reactive({
  question_text: '',
  question_type: '',
  is_required: false
})

const questionTypeOptions = [
  { label: 'Açık Uçlu (Metin)', value: 'text' },
  { label: 'Uzun Metin', value: 'textarea' },
  { label: 'Çoktan Seçmeli', value: 'multiple_choice' },
  { label: 'Çoklu Seçim', value: 'checkbox' },
  { label: 'Derecelendirme', value: 'rating' }
]

const getQuestionTypeLabel = (type) => {
  const option = questionTypeOptions.find(opt => opt.value === type)
  return option ? option.label : type
}

const getQuestionTypeColor = (type) => {
  const colors = {
    text: 'blue',
    textarea: 'cyan',
    multiple_choice: 'green',
    checkbox: 'orange',
    rating: 'purple'
  }
  return colors[type] || 'grey'
}

const fetchSurvey = async () => {
  loading.value = true

  try {
    const result = await surveyStore.fetchSurvey(route.params.id)

    if (result.success) {
      survey.value = surveyStore.currentSurvey
    } else {
      $q.notify({
        type: 'negative',
        message: result.error || 'Anket yüklenemedi',
        position: 'top'
      })
      router.push('/user/surveys')
    }
  } catch (error) {
    $q.notify({
      type: 'negative',
      message: 'Bir hata oluştu',
      position: 'top'
    })
    router.push('/user/surveys')
  } finally {
    loading.value = false
  }
}

const updateSurvey = async () => {
  updating.value = true

  try {
    const result = await surveyStore.updateSurvey(survey.value.id, survey.value)

    if (result.success) {
      $q.notify({
        type: 'positive',
        message: 'Anket güncellendi!',
        position: 'top'
      })
    } else {
      $q.notify({
        type: 'negative',
        message: result.error || 'Anket güncellenemedi',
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
    updating.value = false
  }
}

const saveQuestion = async () => {
  savingQuestion.value = true

  try {
    const result = await surveyStore.createQuestion(survey.value.id, questionForm)

    if (result.success) {
      $q.notify({
        type: 'positive',
        message: 'Soru eklendi!',
        position: 'top'
      })
      closeQuestionDialog()
      await fetchSurvey() // Refresh survey data
    } else {
      $q.notify({
        type: 'negative',
        message: result.error || 'Soru eklenemedi',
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
    savingQuestion.value = false
  }
}

const closeQuestionDialog = () => {
  addQuestion.value = false
  questionForm.question_text = ''
  questionForm.question_type = ''
  questionForm.is_required = false
}

const editQuestion = (question) => {
  $q.notify({
    type: 'info',
    message: 'Soru düzenleme özelliği yakında eklenecek',
    position: 'top'
  })
}

const deleteQuestion = (question) => {
  $q.notify({
    type: 'info',
    message: 'Soru silme özelliği yakında eklenecek',
    position: 'top'
  })
}

onMounted(() => {
  fetchSurvey()
})
</script>

<style scoped>
.question-card {
  transition: transform 0.2s;
}

.question-card:hover {
  transform: translateY(-2px);
}
</style>
