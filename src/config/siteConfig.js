/**
 * Centralized configuration for LearnGrid.
 * Configure environment variables in `.env` (see `.env.example`) when connecting
 * your NestJS + MongoDB backend.
 */
export const siteConfig = {
  brandName: 'LearnGrid',
  tagline: 'Find the Right Tuition. Build Your Teaching Journey.',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '',

  contact: {
    email: 'hello@learngrid.in', // Replace with your official support email
    whatsappCoordinatorNumber: import.meta.env.VITE_WHATSAPP_COORDINATOR || '', // Country code + digits, no +
    officeAddress: '', // Set when ready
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
