import api from './api'

// Authentication API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  logout: () => api.post('/auth/logout'),
  getCurrentUser: () => api.get('/auth/me')
}

// Survey API
export const surveyAPI = {
  // Public endpoints
  getPublicSurveys: (params = {}) => api.get('/surveys/public', { params }),
  getPublicSurvey: (id) => api.get(`/surveys/${id}/public`),
  submitResponse: (id, responseData) => api.post(`/surveys/${id}/responses`, responseData),
  getSurveyResults: (id) => api.get(`/surveys/${id}/results`),

  // Authenticated endpoints
  getSurveys: (params = {}) => api.get('/surveys', { params }),
  createSurvey: (surveyData) => api.post('/surveys', surveyData),
  getSurvey: (id) => api.get(`/surveys/${id}`),
  updateSurvey: (id, surveyData) => api.put(`/surveys/${id}`, surveyData),
  deleteSurvey: (id) => api.delete(`/surveys/${id}`),

  // Analytics
  getSurveyAnalytics: (id) => api.get(`/surveys/${id}/analytics`)
}

// Question API
export const questionAPI = {
  createQuestion: (surveyId, questionData) => api.post(`/surveys/${surveyId}/questions`, questionData),
  updateQuestion: (id, questionData) => api.put(`/questions/${id}`, questionData),
  deleteQuestion: (id) => api.delete(`/questions/${id}`)
}

// Response API
export const responseAPI = {
  getSurveyResults: (id) => api.get(`/surveys/${id}/results`),
  getSurveyAnalytics: (id) => api.get(`/surveys/${id}/analytics`)
}

export default {
  authAPI,
  surveyAPI,
  questionAPI,
  responseAPI
}
