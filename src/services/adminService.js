import { apiRequest, getAuthToken, isApiConfigured } from './api';

/**
 * Admin, Tutor Profile, Application & Enquiry services aligned with TutionGrid-Backend.
 */
export const adminService = {
  isConnected() {
    return isApiConfigured();
  },

  async getDashboard() {
    if (!isApiConfigured() || !getAuthToken()) {
      return { apiConnected: isApiConfigured(), stats: null, recentTuitions: [], recentApplications: [], recentTutors: [] };
    }
    const data = await apiRequest('/admin/dashboard');
    return { apiConnected: true, ...data };
  },

  async getTutors(params = {}) {
    if (!isApiConfigured() || !getAuthToken()) {
      return { items: [], total: 0, apiConnected: isApiConfigured() };
    }
    const sp = new URLSearchParams();
    if (params.search?.trim()) sp.set('search', params.search.trim());
    if (params.verificationStatus && params.verificationStatus !== 'All') {
      sp.set('verificationStatus', params.verificationStatus);
    }
    const qs = sp.toString() ? `?${sp.toString()}` : '';
    const data = await apiRequest(`/admin/tutors${qs}`);
    return { items: data?.items || [], total: data?.total ?? 0, apiConnected: true };
  },

  async updateTutorVerification(tutorProfileId, verificationStatus) {
    return apiRequest(`/tutors/${encodeURIComponent(tutorProfileId)}/verification`, {
      method: 'PATCH',
      body: JSON.stringify({ verificationStatus }),
    });
  },

  async createTuition(payload) {
    return apiRequest('/tuitions', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async updateTuition(tuitionId, payload) {
    return apiRequest(`/tuitions/${encodeURIComponent(tuitionId)}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  },

  async updateTuitionStatus(tuitionId, status) {
    return apiRequest(`/tuitions/${encodeURIComponent(tuitionId)}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  },

  async deleteTuition(tuitionId) {
    return apiRequest(`/tuitions/${encodeURIComponent(tuitionId)}`, {
      method: 'DELETE',
    });
  },

  async getAllApplications(params = {}) {
    if (!isApiConfigured() || !getAuthToken()) {
      return { items: [], total: 0, apiConnected: isApiConfigured() };
    }
    const sp = new URLSearchParams();
    if (params.status && params.status !== 'All') sp.set('status', params.status);
    const qs = sp.toString() ? `?${sp.toString()}` : '';
    const data = await apiRequest(`/admin/applications${qs}`);
    return { items: data?.items || [], total: data?.total ?? 0, apiConnected: true };
  },

  async updateApplicationStatus(applicationId, status) {
    return apiRequest(`/applications/${encodeURIComponent(applicationId)}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  },
};

export const tutorProfileService = {
  async getMyProfile() {
    if (!isApiConfigured() || !getAuthToken()) return null;
    return apiRequest('/tutors/profile');
  },

  async saveMyProfile(payload) {
    return apiRequest('/tutors/profile', {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  },
};

export const applicationService = {
  isConnected() {
    return isApiConfigured();
  },

  async getMyApplications() {
    if (!isApiConfigured() || !getAuthToken()) {
      return { items: [], apiConnected: isApiConfigured() };
    }
    const data = await apiRequest('/applications/my-applications');
    return { items: data?.items || [], total: data?.total ?? 0, apiConnected: true };
  },

  async applyToTuition(tuitionId, message = '') {
    return apiRequest('/applications', {
      method: 'POST',
      body: JSON.stringify({ tuitionId, message }),
    });
  },
};

export const enquiryService = {
  async submit(tuitionId, message) {
    return apiRequest('/enquiries', {
      method: 'POST',
      body: JSON.stringify({ tuitionId, message }),
    });
  },

  async getMyEnquiries() {
    if (!isApiConfigured() || !getAuthToken()) return { items: [] };
    return apiRequest('/enquiries/my-enquiries');
  },
};
