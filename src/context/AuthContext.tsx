"use client";

import React, { createContext, useState, useEffect, ReactNode } from "react";

// 🧩 Tipo do contexto
type AuthContextType = {
  token: string | null;
  login: (token: string) => Promise<void>;
  logout: () => Promise<void>;
  isLoading: boolean;
};

// 🧱 Contexto
export const AuthContext = createContext<AuthContextType>({
  token: null,
  login: async () => {},
  logout: async () => {},
  isLoading: true,
});

// 🔒 Wrapper simples para web
const Storage = {
  async getItem(key: string) {
    if (typeof window === "undefined") return null;
    try {
      return localStorage.getItem(key);
    } catch (err) {
      console.error("Erro ao obter item:", err);
      return null;
    }
  },

  async setItem(key: string, value: string) {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(key, value);
    } catch (err) {
      console.error("Erro ao salvar item:", err);
    }
  },

  async deleteItem(key: string) {
    if (typeof window === "undefined") return;
    try {
      localStorage.removeItem(key);
    } catch (err) {
      console.error("Erro ao remover item:", err);
    }
  },
};

// 🧠 Provider
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // 🚀 Carrega o token ao montar o app
  useEffect(() => {
    const loadToken = async () => {
      const savedToken = await Storage.getItem("token");
      if (savedToken) setToken(savedToken);
      setIsLoading(false);
    };
    loadToken();
  }, []);

  // 🧠 Login — salva o token
  const login = async (newToken: string) => {
    await Storage.setItem("token", newToken);
    setToken(newToken);
  };

  // 🚪 Logout — remove o token
  const logout = async () => {
    await Storage.deleteItem("token");
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};
