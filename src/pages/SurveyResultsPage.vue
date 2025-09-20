<template>
  <q-page class="q-pa-lg">
    <div class="container">
      <div class="row q-mb-lg">
        <div class="col">
          <h4 class="text-h4">{{ surveyStore.currentSurvey?.title }} - Sonuçlar</h4>
        </div>
        <div class="col-auto">
          <q-btn
            color="primary"
            icon="download"
            label="PDF İndir"
            outline
            @click="downloadPDF"
          />
          <q-btn
            color="secondary"
            icon="table_chart"
            label="Excel İndir"
            outline
            class="q-ml-sm"
            @click="downloadExcel"
          />
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="surveyStore.loading" class="text-center q-py-xl">
        <q-spinner color="primary" size="3em" />
        <p class="q-mt-md text-grey-7">Sonuçlar yükleniyor...</p>
      </div>

      <!-- Error State -->
      <div v-else-if="surveyStore.error" class="text-center q-py-xl">
        <q-icon name="error" size="3rem" color="negative" class="q-mb-md" />
        <h5 class="text-negative q-mb-md">Hata</h5>
        <p class="text-grey-7">{{ surveyStore.error }}</p>
        <q-btn
          color="primary"
          label="Tekrar Dene"
          @click="fetchResults"
          class="q-mt-md"
        />
      </div>

      <!-- Results Content -->
      <div v-else-if="surveyStore.currentSurvey">
        <!-- General Stats -->
        <q-card class="q-mb-lg">
          <q-card-section>
            <h5 class="text-h6 q-mb-md">Genel Bilgiler</h5>
            <div class="row q-gutter-lg">
              <div class="col-12 col-md-4">
                <q-card class="stat-card bg-blue-1">
                  <q-card-section class="text-center">
                    <q-icon name="people" size="2rem" color="primary" class="q-mb-sm" />
                    <div class="text-h5 text-weight-bold">{{ surveyStore.surveyResults?.total_responses || 0 }}</div>
                    <div class="text-caption text-grey-7">Toplam Cevap</div>
                  </q-card-section>
                </q-card>
              </div>
              <div class="col-12 col-md-4">
                <q-card class="stat-card bg-green-1">
                  <q-card-section class="text-center">
                    <q-icon name="check_circle" size="2rem" color="positive" class="q-mb-sm" />
                    <div class="text-h5 text-weight-bold">
                      {{ surveyStore.surveyResults?.completion_rate || 0 }}%
                    </div>
                    <div class="text-caption text-grey-7">Tamamlanma Oranı</div>
                  </q-card-section>
                </q-card>
              </div>
              <div class="col-12 col-md-4">
                <q-card class="stat-card bg-orange-1">
                  <q-card-section class="text-center">
                    <q-icon name="schedule" size="2rem" color="warning" class="q-mb-sm" />
                    <div class="text-h5 text-weight-bold">
                      {{ surveyStore.surveyResults?.average_time || '0' }} dk
                    </div>
                    <div class="text-caption text-grey-7">Ortalama Süre</div>
                  </q-card-section>
                </q-card>
              </div>
            </div>
          </q-card-section>
        </q-card>

        <!-- Question Results -->
        <div class="row q-gutter-lg">
          <div
            class="col-12"
            v-for="(questionResult, index) in surveyStore.surveyResults?.question_results || []"
            :key="questionResult.question_id"
          >
            <q-card>
              <q-card-section>
                <h6 class="text-h6 q-mb-md">
                  Soru {{ index + 1 }}: {{ questionResult.question_text }}
                </h6>

                <!-- Text/textarea responses -->
                <div v-if="questionResult.type === 'text' || questionResult.type === 'textarea'">
                  <div
                    v-for="response in questionResult.responses"
                    :key="response.id"
                    class="response-item q-pa-md q-mb-sm bg-grey-1 rounded-borders"
                  >
                    <q-icon name="chat" color="grey-6" class="q-mr-sm" />
                    {{ response.answer_text }}
                  </div>
                </div>

                <!-- Multiple choice results -->
                <div v-else-if="questionResult.type === 'multiple_choice' || questionResult.type === 'checkbox'">
                  <div class="row q-gutter-md">
                    <div
                      class="col-12 col-md-6"
                      v-for="option in questionResult.options"
                      :key="option.id"
                    >
                      <q-card class="option-result">
                        <q-card-section class="text-center">
                          <div class="text-h6 q-mb-sm">{{ option.option_text }}</div>
                          <div class="row items-center justify-center">
                            <q-linear-progress
                              :value="option.percentage / 100"
                              color="primary"
                              size="8px"
                              class="col-8"
                            />
                            <div class="col-4 text-center text-h6 q-ml-md">
                              {{ option.count }} ({{ option.percentage }}%)
                            </div>
                          </div>
                        </q-card-section>
                      </q-card>
                    </div>
                  </div>
                </div>

                <!-- Rating results -->
                <div v-else-if="questionResult.type === 'rating'" class="text-center">
                  <div class="rating-display">
                    <q-rating
                      :model-value="questionResult.average_rating"
                      size="3rem"
                      color="orange"
                      icon="star_border"
                      icon-selected="star"
                      :max="5"
                      readonly
                    />
                    <div class="text-h6 q-mt-sm">
                      Ortalama: {{ questionResult.average_rating }}/5
                    </div>
                    <div class="text-caption text-grey-7">
                      {{ questionResult.total_responses }} cevap
                    </div>
                  </div>
                </div>
              </q-card-section>
            </q-card>
          </div>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useSurveyStore } from '../stores/surveys'

const route = useRoute()
const router = useRouter()
const $q = useQuasar()
const surveyStore = useSurveyStore()

const fetchResults = async () => {
  const result = await surveyStore.fetchSurveyResults(route.params.id)

  if (!result.success) {
    $q.notify({
      type: 'negative',
      message: result.error || 'Sonuçlar yüklenemedi',
      position: 'top'
    })
    router.push('/')
  }
}

const downloadPDF = () => {
  $q.notify({
    type: 'info',
    message: 'PDF indirme özelliği yakında eklenecek',
    position: 'top'
  })
}

const downloadExcel = () => {
  $q.notify({
    type: 'info',
    message: 'Excel indirme özelliği yakında eklenecek',
    position: 'top'
  })
}

onMounted(() => {
  fetchResults()
})
</script>

<style scoped>
.stat-card {
  border: 1px solid rgba(0,0,0,0.12);
}

.response-item {
  transition: background-color 0.2s;
}

.response-item:hover {
  background-color: rgba(0,0,0,0.04);
}

.option-result {
  border: 1px solid rgba(0,0,0,0.12);
}

.rating-display {
  padding: 2rem;
}
</style>
