// src/pages/Login.js
import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { AuthContext } from '../context/AuthContext';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  padding: 20px;
`;
const Input = styled.input`
  padding: 8px;
  width: 100%;
  max-width: 300px;
  margin-bottom: 12px;
  border: 1px solid #ccc;
  border-radius: 4px;
`;
const Button = styled.button`
  padding: 8px 16px;
  background: #2d8cff;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
`;

export default function Login() {
  const [name, setName] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = e => {
    e.preventDefault();
    if (!name.trim()) return;
    login(name.trim());
    navigate('/', { replace: true });
  };

  return (
    <Container>
      <h1>Вход</h1>
      <form onSubmit={handleSubmit}>
        <Input
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Введите имя"
        />
        <Button type="submit">Войти</Button>
      </form>
    </Container>
  );
}
