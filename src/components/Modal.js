import React from 'react';
import styled from 'styled-components';

// Полупрозрачный фон на всю страницу
const Overlay = styled.div`
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
`;

// Окно модалки
const ModalWrapper = styled.div`
  position: relative;
  background: #fff;
  padding: 20px;
  border-radius: 8px;
  max-width: 500px;
  width: 100%;
`;

// Кнопка закрыть
const CloseButton = styled.button`
  position: absolute;
  top: 10px; right: 10px;
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
`;

export default function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;
  return (
    <Overlay>
      <ModalWrapper>
        <CloseButton onClick={onClose}>×</CloseButton>
        {children}
      </ModalWrapper>
    </Overlay>
  );
}
