// src/App.js
import React, { useContext, useState } from 'react';
import styled from 'styled-components';
import { TasksContext } from '../context/TasksContext';
import Modal from '../components/Modal';
import TaskItem from '../components/TaskItem';

const Container = styled.div`
  padding: 20px;
  max-width: 600px;
  margin: auto;
`;

const AddButton = styled.button`
  padding: 8px 16px;
  margin-bottom: 16px;
  background: #2d8cff;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
`;

const Input = styled.input`
  padding: 8px;
  width: 100%;
  margin-bottom: 12px;
  border: 1px solid #ccc;
  border-radius: 4px;
`;

function App() {
  const { tasks, addTask, editTask, removeTask } = useContext(TasksContext);

  // модалка для создания
  const [isNewOpen, setIsNewOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  // модалка для редактирования
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [currentTask, setCurrentTask] = useState(null);
  const [filter, setFilter] = useState('all');
  const filteredTasks = tasks.filter(task => {
  if (filter === 'active') return !task.completed;
  if (filter === 'completed') return task.completed;
  return true; // all
});

  const handleSaveNew = () => {
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    addTask({ title: trimmed, completed: false });
    setNewTitle('');
    setIsNewOpen(false);
  };

  const handleToggle = (id, completed) => {
    const task = tasks.find(t => t.id === id);
    editTask(id, { ...task, completed });
  };

  const openEditModal = task => {
    setCurrentTask(task);
    setEditTitle(task.title);
    setIsEditOpen(true);
  };

  const handleSaveEdit = () => {
    const trimmed = editTitle.trim();
    if (!trimmed || !currentTask) return;
    editTask(currentTask.id, { ...currentTask, title: trimmed });
    setCurrentTask(null);
    setEditTitle('');
    setIsEditOpen(false);
  };

  return (
    <Container>
      <h1>Task Manager</h1>

      <AddButton onClick={() => setIsNewOpen(true)}>
        Добавить задачу
      </AddButton>

      {/* Модалка создания */}
      <Modal isOpen={isNewOpen} onClose={() => setIsNewOpen(false)}>
        <h2>Новая задача</h2>
        <Input
          value={newTitle}
          onChange={e => setNewTitle(e.target.value)}
          placeholder="Введите заголовок"
        />
        <AddButton onClick={handleSaveNew}>Сохранить</AddButton>
      </Modal>

      {/* Модалка редактирования */}
      <Modal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)}>
        <h2>Редактировать задачу</h2>
        <Input
          value={editTitle}
          onChange={e => setEditTitle(e.target.value)}
          placeholder="Новый заголовок"
        />
        <AddButton onClick={handleSaveEdit}>Обновить</AddButton>
      </Modal>

      {/* Кнопки-фильтры */}
<div style={{ marginBottom: 16 }}>
  <button
    onClick={() => setFilter('all')}
    disabled={filter === 'all'}
  >
    Все
  </button>
  <button
    onClick={() => setFilter('active')}
    disabled={filter === 'active'}
    style={{ marginLeft: 8 }}
  >
    Активные
  </button>
  <button
    onClick={() => setFilter('completed')}
    disabled={filter === 'completed'}
    style={{ marginLeft: 8 }}
  >
    Выполненные
  </button>
</div>


      {/* Список задач */}
      {tasks.length === 0 ? (
        <p>Задач пока нет.</p>
      ) : (
        filteredTasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={handleToggle}
            onDelete={removeTask}
            onEdit={openEditModal}
          />
        ))
      )}
    </Container>
  );
}

export default App;
