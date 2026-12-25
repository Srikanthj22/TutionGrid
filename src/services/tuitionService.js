import { apiRequest, isApiConfigured } from './api';

/**
 * Database-backed tuition service.
 * All mock/sample tuition data has been removed so your frontend connects cleanly
 * to your NestJS + MongoDB backend once `VITE_API_BASE_URL` is configured.
 */
function buildQueryString(params = {}) {
  const sp = new URLSearchParams();
  if (params.query?.trim()) sp.set('q', params.query.trim());
  if (params.subject && params.subject !== 'All Subjects') sp.set('subject', params.subject);
  if (params.classLevel && params.classLevel !== 'All Classes') sp.set('classLevel', params.classLevel);
  if (params.location && params.location !== 'All Locations') sp.set('location', params.location);
  if (params.mode && params.mode !== 'All Modes') sp.set('mode', params.mode);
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
      return { items: [], apiConnected: false, error: null };
    }
    const qs = buildQueryString(filters);
    const data = await apiRequest(`/tuitions${qs}`);
    const items = Array.isArray(data) ? data : data?.items || data?.data || [];
    return { items, apiConnected: true, error: null };
  },

  async getFeatured(limit = 4) {
    if (!isApiConfigured()) {
      return { items: [], apiConnected: false, error: null };
    }
    const data = await apiRequest(`/tuitions/featured?limit=${limit}`);
    const items = Array.isArray(data) ? data : data?.items || data?.data || [];
    return { items, apiConnected: true, error: null };
  },

  async getById(id) {
    if (!isApiConfigured()) {
      return { tuition: null, apiConnected: false };
    }
    const data = await apiRequest(`/tuitions/${encodeURIComponent(id)}`);
    return { tuition: data?.tuition || data?.data || data || null, apiConnected: true };
  },

  async getRelated(currentId, subject, limit = 3) {
    if (!isApiConfigured()) return [];
    try {
      const qs = buildQueryString({ subject, status: 'Active' });
      const data = await apiRequest(`/tuitions${qs}`);
      const items = Array.isArray(data) ? data : data?.items || data?.data || [];
      return items.filter((item) => item._id !== currentId && item.id !== currentId).slice(0, limit);
    } catch {
      return [];
    }
  },
};
