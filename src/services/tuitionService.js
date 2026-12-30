import { apiRequest, getAuthToken, isApiConfigured } from './api';

/**
 * Tuition service wired directly to TutionGrid-Backend (NestJS + MongoDB).
 * All /tuitions endpoints require a valid TUTOR or ADMIN Bearer token.
 */
function buildQueryString(params = {}) {
  const sp = new URLSearchParams();
  if (params.page) sp.set('page', String(params.page));
  if (params.limit) sp.set('limit', String(params.limit));
  if (params.search?.trim() || params.query?.trim()) {
    sp.set('search', (params.search || params.query).trim());
  }
  if (params.subject && params.subject !== 'All Subjects') sp.set('subject', params.subject);
  if (params.classLevel && params.classLevel !== 'All Classes') sp.set('classLevel', params.classLevel);
  if (params.location && params.location !== 'All Locations') sp.set('location', params.location);
  if (params.teachingMode && params.teachingMode !== 'All Modes') {
    sp.set('teachingMode', params.teachingMode);
  } else if (params.mode && params.mode !== 'All Modes') {
    sp.set('teachingMode', params.mode);
  }
  if (params.status && params.status !== 'All Status') sp.set('status', params.status);
  const str = sp.toString();
  return str ? `?${str}` : '';
}

export const tuitionService = {
  isConnected() {
    return isApiConfigured();
  },

  async getAll(filters = {}) {
    if (!isApiConfigured()) {
      return { items: [], total: 0, apiConnected: false, requiresAuth: false };
    }
    if (!getAuthToken()) {
      return { items: [], total: 0, apiConnected: true, requiresAuth: true };
    }
    const qs = buildQueryString(filters);
    const data = await apiRequest(`/tuitions${qs}`);
    const items = Array.isArray(data) ? data : data?.items || [];
    return { items, total: data?.total ?? items.length, apiConnected: true, requiresAuth: false };
  },

  async getFeatured(limit = 4) {
    if (!isApiConfigured()) {
      return { items: [], apiConnected: false, requiresAuth: false };
    }
    if (!getAuthToken()) {
      return { items: [], apiConnected: true, requiresAuth: true };
    }
    const data = await apiRequest(`/tuitions?page=1&limit=${limit}&status=Active`);
    const items = Array.isArray(data) ? data : data?.items || [];
    return { items, apiConnected: true, requiresAuth: false };
  },

  async getById(id) {
    if (!isApiConfigured()) {
      return { tuition: null, apiConnected: false, requiresAuth: false };
    }
    if (!getAuthToken()) {
      return { tuition: null, apiConnected: true, requiresAuth: true };
    }
    const data = await apiRequest(`/tuitions/${encodeURIComponent(id)}`);
    return { tuition: data?.tuition || data || null, apiConnected: true, requiresAuth: false };
  },
};
