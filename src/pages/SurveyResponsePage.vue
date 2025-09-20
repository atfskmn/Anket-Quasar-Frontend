<template>
  <q-page class="q-pa-lg">
    <div class="container">
      <div class="row justify-center">
        <div class="col-12 col-md-10 col-lg-8">
          <q-card class="survey-response-card">
            <q-card-section class="bg-primary text-white">
              <div class="text-center">
                <q-icon name="assignment" size="3rem" class="q-mb-md" />
                <h4 class="text-h4 q-ma-none">{{ surveyStore.currentSurvey?.title }}</h4>
                <p v-if="surveyStore.currentSurvey?.description" class="q-mt-sm q-mb-none">
                  {{ surveyStore.currentSurvey.description }}
                </p>
              </div>
            </q-card-section>

            <q-card-section>
              <!-- Progress Bar -->
              <div class="q-mb-lg">
                <div class="row items-center q-mb-sm">
                  <div class="col">
                    <span class="text-weight-bold">Soru {{ currentQuestionIndex + 1 }}/{{ surveyStore.currentSurvey?.questions?.length || 0 }}</span>
                  </div>
                  <div class="col-auto text-caption text-grey-7">
                    {{ Math.round(((currentQuestionIndex + 1) / (surveyStore.currentSurvey?.questions?.length || 1)) * 100) }}% tamamlandı
                  </div>
                </div>
                <q-linear-progress
                  :value="(currentQuestionIndex + 1) / (surveyStore.currentSurvey?.questions?.length || 1)"
                  color="primary"
                  size="8px"
                />
              </div>

              <!-- Current Question -->
              <div v-if="currentQuestion" class="question-container q-mb-xl">
                <h5 class="text-h6 q-mb-lg">{{ currentQuestion.question_text }}</h5>

                <!-- Text Input -->
                <q-input
                  v-if="currentQuestion.question_type === 'text'"
                  v-model="responses[currentQuestion.id]"
                  label="Cevabınız"
                  outlined
                  :required="currentQuestion.is_required"
                  class="q-mb-md"
                />

                <!-- Textarea -->
                <q-input
                  v-else-if="currentQuestion.question_type === 'textarea'"
                  v-model="responses[currentQuestion.id]"
                  label="Cevabınız"
                  type="textarea"
                  outlined
                  :required="currentQuestion.is_required"
                  rows="4"
                  class="q-mb-md"
                />

                <!-- Multiple Choice -->
                <div v-else-if="currentQuestion.question_type === 'multiple_choice'">
                  <q-option-group
                    v-model="responses[currentQuestion.id]"
                    :options="currentQuestion.options || []"
                    color="primary"
                    type="radio"
                    :required="currentQuestion.is_required"
                  />
                </div>

                <!-- Checkbox -->
                <div v-else-if="currentQuestion.question_type === 'checkbox'">
                  <q-option-group
                    v-model="responses[currentQuestion.id]"
                    :options="currentQuestion.options || []"
                    color="primary"
                    type="checkbox"
                    :required="currentQuestion.is_required"
                  />
                </div>

                <!-- Rating -->
                <div v-else-if="currentQuestion.question_type === 'rating'" class="text-center">
                  <div class="rating-container q-mb-md">
                    <q-rating
                      v-model="responses[currentQuestion.id]"
                      size="2rem"
                      color="orange"
                      icon="star_border"
                      icon-selected="star"
                      :max="5"
                      :required="currentQuestion.is_required"
                    />
                  </div>
                  <div class="rating-labels">
                    <span class="text-caption text-grey-6">Kötü</span>
                    <span class="text-caption text-grey-6 q-ml-auto">Mükemmel</span>
                  </div>
                </div>
              </div>
            </q-card-section>

            <q-card-actions class="q-pa-lg">
              <q-btn
                flat
                label="Önceki"
                :disable="currentQuestionIndex === 0"
                @click="previousQuestion"
                class="col"
              />
              <q-space />
              <q-btn
                color="primary"
                :label="currentQuestionIndex === (surveyStore.currentSurvey?.questions?.length || 1) - 1 ? 'Gönder' : 'Sonraki'"
                @click="nextQuestion"
                :loading="loading"
                unelevated
                class="col"
              />
            </q-card-actions>
          </q-card>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed, reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useSurveyStore } from '../stores/surveys'

const route = useRoute()
const router = useRouter()
const $q = useQuasar()
const surveyStore = useSurveyStore()

const loading = ref(false)
const currentQuestionIndex = ref(0)
const responses = reactive({})

const currentQuestion = computed(() => {
  const questions = surveyStore.currentSurvey?.questions || []
  return questions[currentQuestionIndex.value] || null
})

const nextQuestion = async () => {
  // Validate current question
  if (currentQuestion.value?.is_required && !responses[currentQuestion.value.id]) {
    $q.notify({
      type: 'negative',
      message: 'Bu soru için cevap gerekli',
      position: 'top'
    })
    return
  }

  // Check if this is the last question
  if (currentQuestionIndex.value >= (surveyStore.currentSurvey?.questions?.length || 1) - 1) {
    await submitSurvey()
  } else {
    currentQuestionIndex.value++
  }
}

const previousQuestion = () => {
  if (currentQuestionIndex.value > 0) {
    currentQuestionIndex.value--
  }
}

const submitSurvey = async () => {
  loading.value = true

  try {
    // Prepare response data
    const responseData = {
      survey_id: surveyStore.currentSurvey.id,
      responses: Object.keys(responses).map(questionId => ({
        question_id: parseInt(questionId),
        answer_text: responses[questionId]
      }))
    }

    const result = await surveyStore.submitResponse(surveyStore.currentSurvey.id, responseData)

    if (result.success) {
      $q.notify({
        type: 'positive',
        message: 'Anket başarıyla gönderildi! Teşekkür ederiz.',
        position: 'top'
      })

      router.push(`/surveys/${surveyStore.currentSurvey.id}/results`)
    } else {
      $q.notify({
        type: 'negative',
        message: result.error || 'Anket gönderilemedi',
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

const fetchSurvey = async () => {
  const result = await surveyStore.fetchPublicSurvey(route.params.id)

  if (!result.success) {
    $q.notify({
      type: 'negative',
      message: result.error || 'Anket yüklenemedi',
      position: 'top'
    })
    router.push('/')
  }
}

onMounted(() => {
  fetchSurvey()
})
</script>

<style scoped>
.survey-response-card {
  min-height: 60vh;
}

.question-container {
  min-height: 300px;
}

.rating-container {
  display: flex;
  justify-content: center;
}

.rating-labels {
  display: flex;
  justify-content: space-between;
  margin-top: 8px;
}
</style>
