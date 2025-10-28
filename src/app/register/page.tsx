"use client";

import { useContext, useEffect, useState } from "react";
import styled from "styled-components";
import { useRouter } from "next/navigation";
import { Mail } from "lucide-react";
import { api } from "@/services/api";
import { AuthContext } from "@/context/AuthContext";

const Register: React.FC = () => {
  const { token } = useContext(AuthContext);
  const router = useRouter();

  useEffect(() => {
    if (token) {
      router.push("/home");
    }
  }, [token, router]);

  const [isLoading, setIsLoading] = useState(false);
  const [showMessage, setShowMessage] = useState<"none" | "success" | "exists">(
    "none"
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    general: "",
  });

  const handleChange =
    (setter: (value: string) => void, field: string) => (text: string) => {
      if (text.startsWith(" ")) return;
      setter(text);
      setErrors((prev) => ({ ...prev, [field]: "", general: "" }));
    };

  const handleRegister = async () => {
    const newErrors = {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      general: "",
    };

    if (!name.trim()) newErrors.name = "Nome é obrigatório.";
    if (!email.trim()) newErrors.email = "E-mail é obrigatório.";
    else if (!email.includes("@") || !email.includes("."))
      newErrors.email = "Digite um e-mail válido.";

    if (!password.trim()) newErrors.password = "Senha é obrigatória.";
    else if (password.length < 8)
      newErrors.password = "A senha deve ter pelo menos 8 caracteres.";

    if (!confirmPassword.trim())
      newErrors.confirmPassword = "Confirme sua senha.";
    else if (password !== confirmPassword)
      newErrors.confirmPassword = "As senhas não coincidem.";

    if (Object.values(newErrors).some((msg) => msg)) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);

    try {
      const response = await api.post("/user/signup", {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password: password.trim(),
      });

      if (response.status === 201) {
        // ✅ Sucesso → exibe mensagem e redireciona em 5s
        setShowMessage("success");
        setTimeout(() => router.push("/home"), 5000);
        return;
      }

      if (response.status === 202) {
        // ⚠️ Conta já existe → exibe mensagem para verificar email
        setShowMessage("exists");
        return;
      }
    } catch (error: any) {
      setErrors((prev) => ({
        ...prev,
        general: error.message || "Erro ao conectar-se ao servidor.",
      }));
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = () => router.push("/login");

  return (
    <Container>
      <Content>
        {showMessage === "success" ? (
          <SuccessBox>
            <h1>Conta criada com sucesso!</h1>
            <p>Você será redirecionado em 5 segundos...</p>
            <Mail size={32} />
          </SuccessBox>
        ) : showMessage === "exists" ? (
          <SuccessBox>
            <h1>Conta já existente</h1>
            <p>Verifique seu email para confirmar o cadastro.</p>
            <Mail size={32} />
            <BtnBack onClick={handleLogin}>Fazer Login</BtnBack>
          </SuccessBox>
        ) : (
          <>
            <Title>Criar Conta</Title>

            <InputGroup>
              <Input
                type="text"
                placeholder="nome"
                value={name}
                onChange={(e) => handleChange(setName, "name")(e.target.value)}
              />
              {errors.name && <ErrorText>{errors.name}</ErrorText>}

              <Input
                type="email"
                placeholder="email"
                value={email}
                onChange={(e) =>
                  handleChange(setEmail, "email")(e.target.value)
                }
              />
              {errors.email && <ErrorText>{errors.email}</ErrorText>}

              <Input
                type="password"
                placeholder="senha"
                value={password}
                onChange={(e) =>
                  handleChange(setPassword, "password")(e.target.value)
                }
              />
              {errors.password && <ErrorText>{errors.password}</ErrorText>}

              <Input
                type="password"
                placeholder="confirmar senha"
                value={confirmPassword}
                onChange={(e) =>
                  handleChange(
                    setConfirmPassword,
                    "confirmPassword"
                  )(e.target.value)
                }
              />
              {errors.confirmPassword && (
                <ErrorText>{errors.confirmPassword}</ErrorText>
              )}
            </InputGroup>

            {errors.general && (
              <ErrorText style={{ textAlign: "center", marginTop: 4 }}>
                {errors.general}
              </ErrorText>
            )}

            <ButtonGroup>
              <BtnEnter onClick={handleRegister} disabled={isLoading}>
                {isLoading ? "Carregando..." : "Registrar-se"}
              </BtnEnter>

              <BtnRegister onClick={handleLogin}>Login</BtnRegister>
            </ButtonGroup>
          </>
        )}
      </Content>
    </Container>
  );
};

// 💅 estilos (sem alteração)
export const Container = styled.main`
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: white;
  height: 100dvh;
  width: 100vw;
`;

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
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
    background-color: #347dd6;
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

export const BtnBack = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;

  background-color: #3f8df29e;
  /* width: 50%; */

  height: 48px;
  border: none;
  border-radius: 8px;
  color: white;
  font-weight: 500;
  cursor: pointer;
  margin-top: 12px;

  &:hover {
    background-color: #3f8df2;
  }
`;

export const ErrorText = styled.p`
  color: red;
  font-size: 12px;
  margin-top: 2px;
  margin-bottom: 4px;
`;

export const SuccessBox = styled.div`
  display: flex;
  flex-direction: column;
  text-align: center;
  justify-content: center;

  gap: 8px;
  width: 100%;

  /* border: 1px solid black; */

  h1 {
    font-size: 28px;
    font-weight: bold;
  }

  p {
    color: #333;
  }

  svg {
    align-self: center;
  }
`;

export default Register;
