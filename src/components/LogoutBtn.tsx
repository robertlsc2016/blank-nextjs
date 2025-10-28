"use client";

import { AuthContext } from "@/context/AuthContext";
import { LogOut } from "lucide-react"; // Ícone leve e moderno
import { useRouter } from "next/navigation";
import { useContext } from "react";
// import { AuthContext } from '../context/AuthContext';
import styled from "styled-components";

export const LogoutBtn: React.FC = () => {
  const { token, login, logout } = useContext(AuthContext);

  //   const { logout } = useContext(AuthContext);
  const router = useRouter();

  const handleLogout = async () => {
    logout();
    router.push("/login");
  };

  return (
    <ButtonContainer onClick={handleLogout} title="Sair">
      <LogOut size={24} />
    </ButtonContainer>
  );
};

export const ButtonContainer = styled.div`
  position: absolute;
  top: 32px;
  right: 24px;
  cursor: pointer;
  color: #222;
  transition: transform 0.15s ease, color 0.2s ease;

  &:hover {
    transform: scale(1.1);
    color: #e53935;
  }
`;
