import { api } from './client';

export const problemsApi = {
  async list() {
    const res = await api.get('/problems');
    return res.data;
  },
  async create(payload) {
    const res = await api.post('/problems', payload);
    return res.data;
  },
  async patch(id, payload) {
    const res = await api.patch(`/problems/${id}`, payload);
    return res.data;
  },
  async accept(id) {
    const res = await api.post(`/problems/${id}/accept`);
    return res.data;
  },
};

