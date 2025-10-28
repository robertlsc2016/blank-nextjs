"use client";

import { useContext, useEffect, useState } from "react";
import styled from "styled-components";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/context/AuthContext";
import { IStreakControl } from "@/types/IStreakControl";
import { getStreakControlUser } from "@/services/getStreakControl";
import { LogoutBtn } from "@/components/LogoutBtn";
import { InitialApresentation } from "@/components/InitialApresentation";

const HomeScreen: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [streakControlUser, setStreakControlUser] =
    useState<IStreakControl | null>(null);

  const { logout } = useContext(AuthContext);
  const router = useRouter();

  useEffect(() => {
    fetchStreakControlUser();
  }, []);

  const fetchStreakControlUser = async () => {
    try {
      const response = await getStreakControlUser();

      if (response.data) {
        setStreakControlUser(response.data);
      }

      setTimeout(() => {
        setIsLoading(false);
      }, 1200);
    } catch (err) {
      logout();
      router.push("/login");
      console.error("Erro ao coletar streak control user", err);
    }
  };

  if (isLoading) return <InitialApresentation />;

  return (
    <Container>
      <Header>
        <div>
          <SmallText>Olá,</SmallText>
          <UserName>{streakControlUser?.name}</UserName>
        </div>

        <StreakBox>
          <StreakNumber>{streakControlUser?.streakDays}</StreakNumber>
          <span>🔥</span>
        </StreakBox>
      </Header>

      <LogoutBtn />

      <Title>Reflexão do Dia</Title>
      <StartButton onClick={() => router.push("/reading")}>
        Iniciar Leitura
      </StartButton>
    </Container>
  );
};

export default HomeScreen;

export const Container = styled.main`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #f2f2f2;
  /* min-height: 100vh; */
  width: 100vwd;
  height: 100dvh;

  gap: 16px;
  position: relative;
`;

export const Header = styled.header`
  position: absolute;
  top: 32px;
  left: 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const SmallText = styled.p`
  color: black;
  font-size: 12px;
  margin: 0;
`;

export const UserName = styled.h1`
  color: black;
  font-size: 32px;
  font-weight: bold;
  margin: 0;
`;

export const StreakBox = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px;
  background-color: #3f8df29e;
  border-radius: 16px;
  width: fit-content;
`;

export const StreakNumber = styled.span`
  font-size: 16px;
  font-weight: bold;
  color: black;
`;

export const Title = styled.h2`
  font-size: 40px;
  font-weight: bold;
  color: black;
  margin-top: 120px;
`;

export const StartButton = styled.button`
  margin-top: 4px;
  padding: 12px 24px;
  background-color: #4ad028bc;
  color: white;
  font-size: 16px;
  font-weight: bold;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background-color: #43c324;
  }
`;
