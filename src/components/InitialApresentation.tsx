'use client';

import styled from 'styled-components';
export const InitialApresentation = () => {
  return (
    <Overlay>
      <Title>BiEday</Title>
    </Overlay>
  );
};


export const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #1167d079;
  width: 100%;
  height: 100vh;
  z-index: 9999;
`;

export const Title = styled.h1`
  font-size: 64px;
  font-weight: bold;
  color: white;
  user-select: none;
`;
