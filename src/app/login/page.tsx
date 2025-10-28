"use client";

import { useState, useContext, useEffect } from "react";
import styled from "styled-components";
import { useRouter } from "next/navigation";
import { api } from "@/services/api";
import { AuthContext } from "@/context/AuthContext";

const Login: React.FC = () => {
  const { token, login } = useContext(AuthContext);
  const router = useRouter();

  useEffect(() => {
    if (token) {
      router.push("/home");
    }
  }, [token, router]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const response = await api.post("/user/signin", { email, password });

      if (response.data.status == 202) {
        setErrorMessage("Usuário não confirmado. Verifique seu email.");
      }

      if (response.data.status === 200) {
        login(response.data.token);
        router.push("/home");
      }
    } catch (error: any) {
      console.error("Erro ao logar:", error);

      // Verifica se o erro vem do backend
      if (error.response) {
        if (error.response.status === 401) {
          setErrorMessage("Senha incorreta. Tente novamente.");
        } else if (error.response.status === 404) {
          setErrorMessage("Usuário não encontrado.");
        } else {
          setErrorMessage("Erro ao efetuar login. Tente novamente mais tarde.");
        }
      } else {
        setErrorMessage("Falha na conexão com o servidor.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = () => {
    router.push("/register");
  };

  return (
    <Container>
      <Content>
        <Title>Login</Title>

        <InputGroup>
          <Input
            type="email"
            placeholder="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            type="password"
            placeholder="senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {errorMessage && <ErrorText>{errorMessage}</ErrorText>}
        </InputGroup>

        <ButtonGroup>
          <BtnEnter onClick={handleLogin} disabled={isLoading}>
            {isLoading ? <span>Carregando...</span> : "Entrar"}
          </BtnEnter>
          <BtnRegister onClick={handleRegister}>Registrar-se</BtnRegister>
        </ButtonGroup>
      </Content>
    </Container>
  );
};

export const Container = styled.main`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  background-color: white;
  height: 100dvh;
  width: 100vw;
`;

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  width: 100%;
  max-width: 320px;
  gap: 12px;
`;

export const Title = styled.h1`
  font-size: 32px;
  font-weight: bold;
  padding-bottom: 8px;
  color: black;
`;

export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`;

export const Input = styled.input`
  width: 100%;
  height: 48px;
  padding: 8px 12px;
  border-radius: 8px;
  background-color: #eeeeee;
  border: none;
  font-size: 16px;
  color: #333;

  &:focus {
    outline: 2px solid #3f8df2;
  }
`;

export const ErrorText = styled.p`
  color: red;
  font-size: 14px;
  margin-top: 4px;
`;

export const ButtonGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  margin-top: 8px;
`;

export const BtnEnter = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #3f8df2;
  width: 100%;
  height: 48px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  color: white;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background-color: #3578e0;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const BtnRegister = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 48px;
  background: transparent;
  border: none;
  color: #606060;
  font-size: 16px;
  border-radius: 8px;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

export default Login;
