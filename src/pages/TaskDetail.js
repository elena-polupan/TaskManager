import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TasksContext } from '../context/TasksContext';
import styled from 'styled-components';

const Container = styled.div`padding:20px; max-width:600px; margin:auto;`;
const Input = styled.input`/* стили */`;
const Button = styled.button`/* стили */`;

export default function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, editTask, removeTask } = useContext(TasksContext);

  const [title, setTitle] = useState('');
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const task = tasks.find(t => String(t.id) === id);
    if (task) {
      setTitle(task.title);
      setCompleted(task.completed);
    }
  }, [id, tasks]);

  const handleSave = () => {
    editTask(id, { title: title.trim(), completed });
    navigate('/');
  };

  const handleDelete = () => {
    removeTask(id);
    navigate('/');
  };

  return (
    <Container>
      <h1>Детали задачи</h1>
      <label>
        Заголовок:
        <Input value={title} onChange={e => setTitle(e.target.value)} />
      </label>
      <div style={{ margin: '12px 0' }}>
        <label>
          <input
            type="checkbox"
            checked={completed}
            onChange={e => setCompleted(e.target.checked)}
          />{' '}
          Выполнено
        </label>
      </div>
      <Button onClick={handleSave}>Сохранить</Button>
      <Button onClick={handleDelete} style={{ background: '#c00' }}>
        Удалить
      </Button>
    </Container>
  );
}
