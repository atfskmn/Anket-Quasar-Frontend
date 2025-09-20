<template>
  <q-page>
    <!-- Ana sayfa içeriği layout'ta tanımlandı -->
    <div class="text-center q-pa-lg">
      <q-icon name="home" size="5rem" color="primary" class="q-mb-lg" />
      <h4 class="text-h4 q-mb-md">Hoş Geldiniz</h4>
      <p class="text-grey-7">
        Anket oluşturmak, yönetmek ve analiz etmek için doğru yerdesiniz.
        Hızlı başlangıç için menüden istediğiniz seçeneği kullanabilirsiniz.
      </p>
    </div>
  </q-page>
</template>

<script setup>
import { useAuthStore } from '../stores/auth'
import { useSurveyStore } from '../stores/surveys'

const authStore = useAuthStore()
const surveyStore = useSurveyStore()
</script>
