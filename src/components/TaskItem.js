// src/components/TaskItem.js
import React from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';

const TaskWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px;
  border-bottom: 1px solid #eee;
`;

// заголовок задачи с отступом и зачёркиванием, если выполнено
const Title = styled.span`
  margin-left: 8px;
  text-decoration: ${({ completed }) =>
    completed ? 'line-through' : 'none'};
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 8px;
`;

// общие стили кнопок
const IconButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 14px;
`;



export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const navigate = useNavigate();
  
  return (
    <TaskWrapper>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id, !task.completed)}
        />
        <Title completed={task.completed}
         style={{ cursor: 'pointer' }}
        onClick={() => navigate(`/tasks/${task.id}`)}
        >
          {task.title || '(без названия)'}
        </Title>
      </div>
      <ButtonGroup>
        <IconButton onClick={() => onEdit(task)}>
          ✎
        </IconButton>
        <IconButton onClick={() => onDelete(task.id)}>
          🗑
        </IconButton>
      </ButtonGroup>
    </TaskWrapper>
  );
}
