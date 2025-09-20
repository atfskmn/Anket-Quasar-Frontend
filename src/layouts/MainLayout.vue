<template>
  <q-layout view="lHh Lpr lFf">
    <!-- Header -->
    <q-header class="bg-primary text-white">
      <q-toolbar>
        <q-toolbar-title class="row items-center">
          <q-icon name="assignment" size="md" class="q-mr-md" />
          <span class="text-h6">Anket Sistemi</span>
        </q-toolbar-title>

        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Menu"
          @click="toggleLeftDrawer"
        />
      </q-toolbar>
    </q-header>

    <!-- Navigation Drawer -->
    <q-drawer
      v-model="leftDrawerOpen"
      show-if-above
      bordered
    >
      <q-scroll-area class="fit">
        <q-list padding>
          <q-item clickable v-ripple to="/">
            <q-item-section avatar>
              <q-icon name="home" />
            </q-item-section>
            <q-item-section>
              <q-item-label>Ana Sayfa</q-item-label>
            </q-item-section>
          </q-item>

          <q-item clickable v-ripple to="/surveys/create" v-if="authStore.isLoggedIn">
            <q-item-section avatar>
              <q-icon name="add" />
            </q-item-section>
            <q-item-section>
              <q-item-label>Anket Oluştur</q-item-label>
            </q-item-section>
          </q-item>

          <q-item clickable v-ripple to="/user/surveys" v-if="authStore.isLoggedIn">
            <q-item-section avatar>
              <q-icon name="dashboard" />
            </q-item-section>
            <q-item-section>
              <q-item-label>Anketlerim</q-item-label>
            </q-item-section>
          </q-item>

          <q-item clickable v-ripple to="/surveys" v-if="authStore.isLoggedIn">
            <q-item-section avatar>
              <q-icon name="assignment" />
            </q-item-section>
            <q-item-section>
              <q-item-label>Tüm Anketler</q-item-label>
            </q-item-section>
          </q-item>

          <q-separator class="q-my-md" />

          <q-item clickable v-ripple to="/login" v-if="!authStore.isLoggedIn">
            <q-item-section avatar>
              <q-icon name="login" />
            </q-item-section>
            <q-item-section>
              <q-item-label>Giriş Yap</q-item-label>
            </q-item-section>
          </q-item>

          <q-item clickable v-ripple to="/register" v-if="!authStore.isLoggedIn">
            <q-item-section avatar>
              <q-icon name="person_add" />
            </q-item-section>
            <q-item-section>
              <q-item-label>Kayıt Ol</q-item-label>
            </q-item-section>
          </q-item>

          <q-item clickable v-ripple @click="logout" v-if="authStore.isLoggedIn">
            <q-item-section avatar>
              <q-icon name="logout" />
            </q-item-section>
            <q-item-section>
              <q-item-label>Çıkış Yap</q-item-label>
            </q-item-section>
          </q-item>
        </q-list>
      </q-scroll-area>
    </q-drawer>

    <!-- Main Content -->
    <q-page-container>
      <!-- Hero Section (only on home page) -->
      <div v-if="$route.path === '/'" class="hero-section">
        <div class="hero-content text-center q-pa-xl">
          <h1 class="text-h3 q-mb-lg text-weight-bold text-primary">
            Kolay Anket Oluşturma
          </h1>
          <p class="text-h6 q-mb-xl text-grey-7">
            Profesyonel anketler oluşturun, sonuçları analiz edin ve raporlar alın
          </p>
          <div class="q-gutter-md">
            <q-btn
              color="primary"
              size="lg"
              label="Anket Oluştur"
              icon="add"
              to="/surveys/create"
              v-if="authStore.isLoggedIn"
              unelevated
            />
            <q-btn
              color="secondary"
              size="lg"
              label="Anketleri Gör"
              icon="assignment"
              to="/surveys"
              outline
            />
          </div>
        </div>
      </div>

      <!-- Features Section (only on home page) -->
      <div v-if="$route.path === '/'" class="features-section bg-grey-1 q-py-xl">
        <div class="container">
          <h2 class="text-h4 text-center q-mb-xl text-weight-bold">Özellikler</h2>
          <div class="row q-gutter-lg">
            <div class="col-12 col-md-4">
              <q-card class="feature-card text-center q-pa-lg">
                <q-icon name="create" size="3rem" color="primary" class="q-mb-md" />
                <h3 class="text-h6 q-mb-md">Kolay Anket Oluşturma</h3>
                <p class="text-grey-7">Sürükle-bırak arayüzü ile dakikalar içinde anket oluşturun</p>
              </q-card>
            </div>
            <div class="col-12 col-md-4">
              <q-card class="feature-card text-center q-pa-lg">
                <q-icon name="analytics" size="3rem" color="primary" class="q-mb-md" />
                <h3 class="text-h6 q-mb-md">Canlı Sonuç Takibi</h3>
                <p class="text-grey-7">Gerçek zamanlı sonuçları takip edin ve analiz edin</p>
              </q-card>
            </div>
            <div class="col-12 col-md-4">
              <q-card class="feature-card text-center q-pa-lg">
                <q-icon name="assessment" size="3rem" color="primary" class="q-mb-md" />
                <h3 class="text-h6 q-mb-md">Grafik Raporlar</h3>
                <p class="text-grey-7">Profesyonel grafik raporlar ve detaylı analizler</p>
              </q-card>
            </div>
          </div>
        </div>
      </div>

      <!-- Popular Surveys Section (only on home page) -->
      <div v-if="$route.path === '/' && surveyStore.publicSurveys.length > 0" class="popular-surveys-section q-py-xl">
        <div class="container">
          <h2 class="text-h4 text-center q-mb-xl text-weight-bold">Popüler Anketler</h2>
          <div class="row q-gutter-lg">
            <div
              class="col-12 col-md-6"
              v-for="survey in surveyStore.publicSurveys.slice(0, 4)"
              :key="survey.id"
            >
              <q-card class="survey-card" clickable @click="$router.push(`/surveys/${survey.id}/respond`)">
                <q-card-section>
                  <div class="row items-center">
                    <q-icon name="assignment" color="primary" size="md" class="q-mr-md" />
                    <div class="col">
                      <div class="text-h6 text-weight-bold">{{ survey.title }}</div>
                      <div class="text-caption text-grey-7">
                        {{ survey.responses_count || 0 }} cevap
                      </div>
                    </div>
                  </div>
                </q-card-section>
              </q-card>
            </div>
          </div>
        </div>
      </div>

      <!-- Page Content -->
      <router-view />
    </q-page-container>

    <!-- Footer -->
    <q-footer class="bg-grey-8 text-white">
      <div class="container q-py-lg">
        <div class="row">
          <div class="col-12 col-md-6">
            <div class="row items-center q-mb-md">
              <q-icon name="assignment" size="md" class="q-mr-md" />
              <span class="text-h6">Anket Sistemi</span>
            </div>
            <p class="text-grey-4">
              Profesyonel anket oluşturma ve analiz platformu.
              Kolay kullanım ve güçlü özellikler ile anketlerinizi yönetin.
            </p>
          </div>
          <div class="col-12 col-md-6">
            <div class="row q-gutter-lg">
              <div class="col">
                <h6 class="q-mb-md">Hızlı Erişim</h6>
                <q-list class="text-grey-4">
                  <q-item clickable>
                    <q-item-section>Ana Sayfa</q-item-section>
                  </q-item>
                  <q-item clickable>
                    <q-item-section>Anket Oluştur</q-item-section>
                  </q-item>
                  <q-item clickable>
                    <q-item-section>Anketlerim</q-item-section>
                  </q-item>
                </q-list>
              </div>
              <div class="col">
                <h6 class="q-mb-md">Destek</h6>
                <q-list class="text-grey-4">
                  <q-item clickable>
                    <q-item-section>Yardım</q-item-section>
                  </q-item>
                  <q-item clickable>
                    <q-item-section>İletişim</q-item-section>
                  </q-item>
                  <q-item clickable>
                    <q-item-section>SSS</q-item-section>
                  </q-item>
                </q-list>
              </div>
            </div>
          </div>
        </div>
        <q-separator class="q-my-md" />
        <div class="text-center text-grey-5">
          <small>© 2024 Anket Sistemi. Tüm hakları saklıdır.</small>
        </div>
      </div>
    </q-footer>
  </q-layout>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useSurveyStore } from '../stores/surveys'

const authStore = useAuthStore()
const surveyStore = useSurveyStore()
const leftDrawerOpen = ref(false)

const toggleLeftDrawer = () => {
  leftDrawerOpen.value = !leftDrawerOpen.value
}

const logout = async () => {
  await authStore.logout()
}

// Fetch public surveys on component mount
surveyStore.fetchPublicSurveys()
</script>
