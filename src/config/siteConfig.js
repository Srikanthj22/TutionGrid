/**
 * Centralized configuration for LearnGrid.
 * Configure environment variables in `.env` (see `.env.example`) when connecting
 * your NestJS + MongoDB backend.
 */
export const siteConfig = {
  brandName: 'LearnGrid',
  tagline: 'Find the Right Tuition. Build Your Teaching Journey.',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '',

  /**
   * Temporary preview flag allowing unauthenticated browsing of /admin and /tutor
   * dashboards while building the NestJS + MongoDB backend.
   * Set to `false` (or configure VITE_ALLOW_DASHBOARD_PREVIEW=false) once JWT guards are active.
   */
  allowDashboardPreview: import.meta.env.VITE_ALLOW_DASHBOARD_PREVIEW !== 'false',

  contact: {
    email: 'hello@learngrid.in',
    whatsappCoordinatorNumber: import.meta.env.VITE_WHATSAPP_COORDINATOR || '',
    officeAddress: '',
    workingHours: 'Mon – Sat, 9:00 AM – 7:30 PM IST',
  },

  social: {
    instagram: import.meta.env.VITE_SOCIAL_INSTAGRAM || '',
    linkedin: import.meta.env.VITE_SOCIAL_LINKEDIN || '',
    youtube: import.meta.env.VITE_SOCIAL_YOUTUBE || '',
    twitter: import.meta.env.VITE_SOCIAL_TWITTER || '',
  },

  maps: {
    searchBaseUrl: 'https://www.google.com/maps/search/?api=1&query=',
  },
};
