import { api } from './client';

export const issuesApi = {
  async list() {
    const res = await api.get('/issues');
    return res.data;
  },
  async create(payload) {
    const res = await api.post('/issues', payload);
    return res.data;
  },
  async patch(id, payload) {
    const res = await api.patch(`/issues/${id}`, payload);
    return res.data;
  },
};

