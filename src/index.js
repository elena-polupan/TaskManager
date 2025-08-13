// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { TasksProvider } from './context/TasksContext';
import { AuthProvider } from './context/AuthContext';
import App from './App';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <TasksProvider>
          <App />
        </TasksProvider>
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
);
