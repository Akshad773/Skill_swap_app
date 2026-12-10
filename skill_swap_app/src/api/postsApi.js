import { api } from './client';

export const postsApi = {
  async list() {
    const res = await api.get('/posts');
    return res.data;
  },
  async create(payload) {
    const res = await api.post('/posts', payload);
    return res.data;
  },
  async patch(id, payload) {
    const res = await api.patch(`/posts/${id}`, payload);
    return res.data;
  },
  async vote(id) {
    const res = await api.post(`/posts/${id}/vote`);
    return res.data;
  },
};

