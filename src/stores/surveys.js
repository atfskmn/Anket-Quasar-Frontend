import { defineStore } from 'pinia'
import { surveyAPI, responseAPI } from '../boot/api-service'

export const useSurveyStore = defineStore('surveys', {
  state: () => ({
    surveys: [],
    currentSurvey: null,
    publicSurveys: [],
    surveyResults: null,
    loading: false,
    error: null
  }),

  getters: {
    getSurveyById: (state) => (id) => {
      return state.surveys.find(survey => survey.id === parseInt(id)) ||
             state.publicSurveys.find(survey => survey.id === parseInt(id))
    },

    activeSurveys: (state) => state.surveys.filter(survey => survey.is_active),
    completedSurveys: (state) => state.surveys.filter(survey => !survey.is_active)
  },

  actions: {
    async fetchSurveys(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await surveyAPI.getSurveys(params)
        this.surveys = response.data.data || response.data
        return { success: true }
      } catch (error) {
        console.error('Fetch surveys error:', error)
        this.error = error.response?.data?.message || 'Anketler yüklenemedi'
        return { success: false, error: this.error }
      } finally {
        this.loading = false
      }
    },

    async fetchPublicSurveys(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await surveyAPI.getPublicSurveys(params)
        this.publicSurveys = response.data.data || response.data
        return { success: true }
      } catch (error) {
        console.error('Fetch public surveys error:', error)
        this.error = error.response?.data?.message || 'Herkese açık anketler yüklenemedi'
        return { success: false, error: this.error }
      } finally {
        this.loading = false
      }
    },

    async fetchSurvey(id) {
      this.loading = true
      this.error = null

      try {
        const response = await surveyAPI.getSurvey(id)
        this.currentSurvey = response.data
        return { success: true }
      } catch (error) {
        console.error('Fetch survey error:', error)
        this.error = error.response?.data?.message || 'Anket yüklenemedi'
        return { success: false, error: this.error }
      } finally {
        this.loading = false
      }
    },

    async fetchPublicSurvey(id) {
      this.loading = true
      this.error = null

      try {
        const response = await surveyAPI.getPublicSurvey(id)
        this.currentSurvey = response.data
        return { success: true }
      } catch (error) {
        console.error('Fetch public survey error:', error)
        this.error = error.response?.data?.message || 'Anket yüklenemedi'
        return { success: false, error: this.error }
      } finally {
        this.loading = false
      }
    },

    async createSurvey(surveyData) {
      this.loading = true
      this.error = null

      try {
        const response = await surveyAPI.createSurvey(surveyData)
        this.surveys.unshift(response.data.survey)
        return { success: true, survey: response.data.survey }
      } catch (error) {
        console.error('Create survey error:', error)
        this.error = error.response?.data?.message || 'Anket oluşturulamadı'
        return { success: false, error: this.error }
      } finally {
        this.loading = false
      }
    },

    async updateSurvey(id, surveyData) {
      this.loading = true
      this.error = null

      try {
        const response = await surveyAPI.updateSurvey(id, surveyData)
        const index = this.surveys.findIndex(s => s.id === parseInt(id))
        if (index !== -1) {
          this.surveys[index] = response.data.survey
        }
        if (this.currentSurvey?.id === parseInt(id)) {
          this.currentSurvey = response.data.survey
        }
        return { success: true }
      } catch (error) {
        console.error('Update survey error:', error)
        this.error = error.response?.data?.message || 'Anket güncellenemedi'
        return { success: false, error: this.error }
      } finally {
        this.loading = false
      }
    },

    async deleteSurvey(id) {
      this.loading = true
      this.error = null

      try {
        await surveyAPI.deleteSurvey(id)
        this.surveys = this.surveys.filter(s => s.id !== parseInt(id))
        if (this.currentSurvey?.id === parseInt(id)) {
          this.currentSurvey = null
        }
        return { success: true }
      } catch (error) {
        console.error('Delete survey error:', error)
        this.error = error.response?.data?.message || 'Anket silinemedi'
        return { success: false, error: this.error }
      } finally {
        this.loading = false
      }
    },

    async submitResponse(id, responseData) {
      this.loading = true
      this.error = null

      try {
        const response = await surveyAPI.submitResponse(id, responseData)
        return { success: true }
      } catch (error) {
        console.error('Submit response error:', error)
        this.error = error.response?.data?.message || 'Cevap gönderilemedi'
        return { success: false, error: this.error }
      } finally {
        this.loading = false
      }
    },

    async fetchSurveyResults(id) {
      this.loading = true
      this.error = null

      try {
        const response = await responseAPI.getSurveyResults(id)
        this.surveyResults = response.data
        return { success: true }
      } catch (error) {
        console.error('Fetch survey results error:', error)
        this.error = error.response?.data?.message || 'Sonuçlar yüklenemedi'
        return { success: false, error: this.error }
      } finally {
        this.loading = false
      }
    }
  }
})
