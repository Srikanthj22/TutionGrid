import { apiRequest, getAuthToken, isApiConfigured, setAuthToken } from './api';

/**
 * Auth service wired directly to TutionGrid-Backend (NestJS + MongoDB).
 * Endpoints:
 *   POST /auth/register  -> { accessToken, user }
 *   POST /auth/login     -> { accessToken, user }
 *   GET  /auth/profile   -> user
 *   PUT  /tutors/profile -> { profile }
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
      return await apiRequest('/auth/profile');
    } catch (err) {
      if (err.status === 401) {
        setAuthToken('');
      }
      return null;
    }
  },

  async registerTutor(payload) {
    // 1. Register user (backend always assigns role: TUTOR)
    const data = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        name: payload.fullName.trim(),
        email: payload.email.trim().toLowerCase(),
        password: payload.password,
      }),
    });

    if (data?.accessToken) {
      setAuthToken(data.accessToken);
    }

    // 2. Save initial TutorProfile immediately if provided
    if (payload.qualification && payload.subjects) {
      const subjectsArray = Array.isArray(payload.subjects)
        ? payload.subjects
        : String(payload.subjects)
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);

      await apiRequest('/tutors/profile', {
        method: 'PUT',
        body: JSON.stringify({
          qualification: payload.qualification,
          subjects: subjectsArray,
          experience: payload.experience || 'Fresher (0–1 year)',
          teachingMode: payload.teachingMode || 'Both',
          location: payload.city?.trim() || 'India',
          availability: payload.availability?.trim() || payload.expectedFee?.trim() || '',
          bio: payload.bio?.trim() || '',
        }),
      });
    }

    return data?.user || data;
  },

  async login({ email, password }) {
    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        email: email.trim().toLowerCase(),
        password,
      }),
    });

    if (data?.accessToken) {
      setAuthToken(data.accessToken);
    }
    return data?.user || data;
  },

  logout() {
    setAuthToken('');
  },
};
