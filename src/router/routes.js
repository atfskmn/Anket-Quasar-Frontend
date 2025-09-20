const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/IndexPage.vue') }
    ]
  },

  // Survey routes
  {
    path: '/surveys',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/UserSurveysPage.vue') },
      { path: 'create', component: () => import('pages/SurveyCreatePage.vue') },
      { path: ':id/edit', component: () => import('pages/SurveyEditPage.vue') },
      { path: ':id/respond', component: () => import('pages/SurveyResponsePage.vue') },
      { path: ':id/results', component: () => import('pages/SurveyResultsPage.vue') }
    ]
  },

  // User routes
  {
    path: '/user',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: 'surveys', component: () => import('pages/UserSurveysPage.vue') },
      { path: 'profile', component: () => import('pages/UserProfilePage.vue') }
    ]
  },

  // Auth routes
  {
    path: '/login',
    component: () => import('pages/LoginPage.vue')
  },
  {
    path: '/register',
    component: () => import('pages/RegisterPage.vue')
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue')
  }
]

export default routes
