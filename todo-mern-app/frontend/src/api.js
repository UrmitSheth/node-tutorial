import axios from 'axios';

const API_BASE_URL = '/api';

export const todoAPI = {
  getAllTodos: () => axios.get(`${API_BASE_URL}/todos`),
  getTodoById: (id) => axios.get(`${API_BASE_URL}/todos/${id}`),
  createTodo: (todo) => axios.post(`${API_BASE_URL}/todos`, todo),
  updateTodo: (id, todo) => axios.put(`${API_BASE_URL}/todos/${id}`, todo),
  deleteTodo: (id) => axios.delete(`${API_BASE_URL}/todos/${id}`)
};
