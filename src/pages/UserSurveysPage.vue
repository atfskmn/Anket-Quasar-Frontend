<template>
  <q-page class="q-pa-lg">
    <div class="container">
      <div class="row q-mb-lg">
        <div class="col">
          <h4 class="text-h4">Anketlerim</h4>
          <p class="text-grey-7" v-if="surveyStore.surveys.length > 0">
            {{ activeSurveys.length }} aktif, {{ completedSurveys.length }} tamamlanmış anket
          </p>
        </div>
        <div class="col-auto">
          <q-btn
            color="primary"
            icon="add"
            label="Yeni Anket"
            unelevated
            to="/surveys/create"
          />
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="surveyStore.loading" class="text-center q-py-xl">
        <q-spinner color="primary" size="3em" />
        <p class="q-mt-md text-grey-7">Anketler yükleniyor...</p>
      </div>

      <!-- Error State -->
      <div v-else-if="surveyStore.error" class="text-center q-py-xl">
        <q-icon name="error" size="3rem" color="negative" class="q-mb-md" />
        <h5 class="text-negative q-mb-md">Hata</h5>
        <p class="text-grey-7">{{ surveyStore.error }}</p>
        <q-btn
          color="primary"
          label="Tekrar Dene"
          @click="fetchSurveys"
          class="q-mt-md"
        />
      </div>

      <!-- Surveys Grid -->
      <div v-else-if="surveyStore.surveys.length > 0" class="row q-gutter-lg">
        <div
          class="col-12 col-md-6 col-lg-4"
          v-for="survey in surveyStore.surveys"
          :key="survey.id"
        >
          <q-card class="survey-card" clickable>
            <q-card-section>
              <div class="row items-center q-mb-md">
                <q-icon
                  :name="survey.is_active ? 'assignment' : 'assignment_turned_in'"
                  color="primary"
                  size="md"
                  class="q-mr-md"
                />
                <div class="col">
                  <h6 class="text-h6 text-weight-bold q-ma-none">{{ survey.title }}</h6>
                  <q-chip
                    :color="survey.is_active ? 'positive' : 'grey'"
                    size="sm"
                    class="q-mt-xs"
                  >
                    {{ survey.is_active ? 'Aktif' : 'Tamamlandı' }}
                  </q-chip>
                </div>
              </div>

              <p class="text-grey-7 q-mb-md" v-if="survey.description">
                {{ survey.description }}
              </p>

              <div class="text-caption text-grey-6 q-mb-md">
                <div>{{ survey.responses_count || 0 }} cevap</div>
                <div>Oluşturulma: {{ formatDate(survey.created_at) }}</div>
                <div v-if="survey.end_date && !survey.is_active">
                  Bitiş: {{ formatDate(survey.end_date) }}
                </div>
              </div>
            </q-card-section>

            <q-card-actions>
              <q-btn
                flat
                color="primary"
                label="Sonuçlar"
                icon="analytics"
                @click="viewResults(survey)"
              />
              <q-btn
                flat
                color="secondary"
                label="Düzenle"
                icon="edit"
                @click="editSurvey(survey)"
              />
              <q-btn
                flat
                color="positive"
                label="Paylaş"
                icon="share"
                @click="shareSurvey(survey)"
              />
            </q-card-actions>
          </q-card>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="text-center q-py-xl">
        <q-icon name="assignment" size="5rem" color="grey-4" class="q-mb-lg" />
        <h5 class="text-grey-6 q-mb-md">Henüz anket oluşturmadınız</h5>
        <p class="text-grey-7 q-mb-lg">
          İlk anketinizi oluşturmak için "Yeni Anket" butonuna tıklayın
        </p>
        <q-btn
          color="primary"
          icon="add"
          label="İlk Anketimi Oluştur"
          unelevated
          to="/surveys/create"
        />
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useSurveyStore } from '../stores/surveys'

const router = useRouter()
const $q = useQuasar()
const surveyStore = useSurveyStore()

const activeSurveys = computed(() =>
  surveyStore.surveys.filter(survey => survey.is_active)
)

const completedSurveys = computed(() =>
  surveyStore.surveys.filter(survey => !survey.is_active)
)

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('tr-TR')
}

const viewResults = (survey) => {
  router.push(`/surveys/${survey.id}/results`)
}

const editSurvey = (survey) => {
  router.push(`/surveys/${survey.id}/edit`)
}

const shareSurvey = (survey) => {
  const url = `${window.location.origin}/surveys/${survey.id}/respond`

  if (navigator.share) {
    navigator.share({
      title: survey.title,
      text: 'Bu ankete katılın!',
      url: url
    })
  } else {
    navigator.clipboard.writeText(url).then(() => {
      $q.notify({
        type: 'positive',
        message: 'Anket linki kopyalandı!',
        position: 'top'
      })
    })
  }
}

const fetchSurveys = async () => {
  const result = await surveyStore.fetchSurveys()
  if (!result.success) {
    $q.notify({
      type: 'negative',
      message: result.error,
      position: 'top'
    })
  }
}

onMounted(() => {
  fetchSurveys()
})
</script>

<style scoped>
.survey-card {
  transition: transform 0.2s;
}

.survey-card:hover {
  transform: translateY(-2px);
}
</style>
