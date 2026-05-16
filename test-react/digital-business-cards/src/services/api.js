import axios from 'axios';

const API_URL = 'http://localhost:5287/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const cardsAPI = {
  // Получить все карточки
  getAll: () => api.get('/cards'),
  
  // Получить одну карточку по ID
  getById: (id) => api.get(`/cards/${id}`),
  
  // Создать новую карточку
  create: (cardData) => api.post('/cards', cardData),
  
  // Обновить карточку
  update: (id, cardData) => api.put(`/cards/${id}`, cardData),
  
  // Удалить карточку
  delete: (id) => api.delete(`/cards/${id}`),
};

export default api;