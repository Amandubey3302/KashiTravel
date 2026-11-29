import client from './client';

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role?: string;
}

export interface UpdateProfileData {
  name?: string;
  email?: string;
  phone?: string;
  password?: string;
}

export const adminApi = {
  login: async (credentials: { email: string; password: string }) => {
    const res = await client.post('/admin/login', credentials);
    return res.data;
  },

  getProfile: async () => {
    const res = await client.get('/admin/me');
    return res.data;
  },

  updateProfile: async (profileData: UpdateProfileData) => {
    const res = await client.put('/admin/profile', profileData);
    return res.data;
  },

  getStats: async () => {
    const res = await client.get('/admin/stats');
    return res.data;
  }
};

export const getProfile = adminApi.getProfile;
export const updateProfile = adminApi.updateProfile;
export const getStats = adminApi.getStats;
export const login = adminApi.login;

export default adminApi;

