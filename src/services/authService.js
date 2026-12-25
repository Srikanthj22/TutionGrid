import { apiRequest, getAuthToken, isApiConfigured, setAuthToken } from './api';

/**
 * Production-ready authentication service.
 * Connects directly to your backend API (NestJS + MongoDB) via `VITE_API_BASE_URL`.
 * No mock users, no hardcoded credentials, and no fake local login fallbacks.
 */
export const authService = {
  hasToken() {
    return Boolean(getAuthToken());
  },

  async getCurrentUser() {
    if (!isApiConfigured() || !getAuthToken()) {
      return null;
    }
    try {
      const data = await apiRequest('/auth/me');
      return data?.user || data || null;
    } catch (err) {
      if (err.status === 401) {
        setAuthToken('');
      }
      return null;
    }
  },

  async registerTutor(payload) {
    const data = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        fullName: payload.fullName.trim(),
        email: payload.email.trim().toLowerCase(),
        mobile: payload.mobile.trim(),
        whatsapp: payload.whatsapp.trim(),
        city: payload.city.trim(),
        qualification: payload.qualification,
        subjects: payload.subjects.trim(),
        classes: payload.classes,
        experience: payload.experience,
        teachingMode: payload.teachingMode,
        expectedFee: payload.expectedFee.trim(),
        bio: payload.bio.trim(),
        password: payload.password,
      }),
    });

    if (data?.accessToken || data?.token) {
      setAuthToken(data.accessToken || data.token);
    }
    return data?.user || data;
  },

  async loginTutor({ identifier, password }) {
    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        identifier: identifier.trim(),
        password,
      }),
    });

    if (data?.accessToken || data?.token) {
      setAuthToken(data.accessToken || data.token);
    }
    return data?.user || data;
  },

  async requestPasswordReset(email) {
    return apiRequest('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email: email.trim().toLowerCase() }),
    });
  },

  logout() {
    setAuthToken('');
  },
};
