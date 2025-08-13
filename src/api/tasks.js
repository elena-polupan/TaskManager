// src/api/tasks.js

import axios from 'axios';

// указываем базовый URL json-server
const API = axios.create({
  baseURL: 'http://localhost:4000'
});

/**
 * Получить список задач
 * @returns Promise<axios.Response>
 */
export const fetchTasks = () => {
  return API.get('/tasks');
};

/**
 * Создать новую задачу
 * @param {Object} data — { title: string, completed: boolean, ... }
 * @returns Promise<axios.Response>
 */
export const createTask = data => {
  return API.post('/tasks', data);
};

/**
 * Обновить задачу целиком
 * @param {number|string} id — ID задачи
 * @param {Object} data — новые поля задачи
 * @returns Promise<axios.Response>
 */
export const updateTask = (id, data) => {
  return API.put(`/tasks/${id}`, data);
};

/**
 * Удалить задачу
 * @param {number|string} id — ID задачи
 * @returns Promise<axios.Response>
 */
export const deleteTask = id => {
  return API.delete(`/tasks/${id}`);
};
