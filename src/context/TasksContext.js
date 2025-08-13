// src/context/TasksContext.js
import React, { createContext, useState, useEffect } from 'react';
import {
  fetchTasks,
  createTask,
  updateTask,
  deleteTask
} from '../api/tasks';

// Создаём контекст
export const TasksContext = createContext();

// Провайдер оборачивает приложение и даёт доступ к задачам и методам
export function TasksProvider({ children }) {
  const [tasks, setTasks] = useState([]);

  // При монтировании — грузим список из json-server
  useEffect(() => {
    fetchTasks()
      .then(res => setTasks(res.data))
      .catch(err => console.error('Ошибка загрузки задач:', err));
  }, []);

  // Добавление новой задачи
  const addTask = async data => {
    const res = await createTask(data);
    setTasks(prev => [...prev, res.data]);
  };

  // Обновление существующей
  const editTask = async (id, data) => {
    const res = await updateTask(id, data);
    setTasks(prev =>
      prev.map(t => (t.id === id ? res.data : t))
    );
  };

  // Удаление задачи
  const removeTask = async id => {
    await deleteTask(id);
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  return (
    <TasksContext.Provider
      value={{ tasks, addTask, editTask, removeTask }}
    >
      {children}
    </TasksContext.Provider>
  );
}
