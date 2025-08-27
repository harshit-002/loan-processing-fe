import { createContext, useState, useEffect, type ReactNode } from "react";
import {
  loginApi,
  registerApi,
  logoutApi,
  fetchCurrentUserApi,
} from "../api/authApi.ts";
import React from "react";

interface User {
  id: number;
  username: string;
  ssnNumber: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  register: (
    username: string,
    password: string,
    ssnNumber: string
  ) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCurrentUserApi()
      .then((res) => {setUser(res.data);})
      .catch(() =>{ setUser(null);})
      .finally(() => setLoading(false));
  }, []);

  const login = async (username: string, password: string) => {
    await loginApi(username, password);
    const res = await fetchCurrentUserApi();
    setUser(res.data);
  };

  const register = async (
    username: string,
    password: string,
    ssnNumber: string
  ) => {
    await registerApi(username, password, ssnNumber);
  };

  const logout = async () => {
    await logoutApi();
    setUser(null);
  };

  return (
    React.createElement(
      AuthContext.Provider,
      { value: { user, loading, login, register, logout }},
      children
    )
  );
};
