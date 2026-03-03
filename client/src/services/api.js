import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const kopfbogenService = {
  getAll() {
    return api.get('/kopfbogen');
  },
  getById(id) {
    return api.get(`/kopfbogen/${id}`);
  },
  create(data) {
    return api.post('/kopfbogen', data);
  },
  update(id, data) {
    return api.put(`/kopfbogen/${id}`, data);
  },
  delete(id) {
    return api.delete(`/kopfbogen/${id}`);
  }
};

export const zuordnungService = {
  getAll() {
    return api.get('/zuordnung');
  },
  getByUser(userid) {
    return api.get(`/zuordnung/user/${userid}`);
  },
  create(data) {
    return api.post('/zuordnung', data);
  },
  delete(id) {
    return api.delete(`/zuordnung/${id}`);
  }
};

export const bankverbindungService = {
  getAll() {
    return api.get('/bankverbindung');
  }
};

export const standortService = {
  getAll() {
    return api.get('/standort');
  }
};

// CRUD for bankverbindung
bankverbindungService.create = (data) => api.post('/bankverbindung', data);
bankverbindungService.update = (id, data) => api.put(`/bankverbindung/${id}`, data);
bankverbindungService.delete = (id) => api.delete(`/bankverbindung/${id}`);

// CRUD for standort
standortService.create = (data) => api.post('/standort', data);
standortService.update = (id, data) => api.put(`/standort/${id}`, data);
standortService.delete = (id) => api.delete(`/standort/${id}`);

export default api;
