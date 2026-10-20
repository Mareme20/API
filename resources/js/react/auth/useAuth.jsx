import React from 'react';
import { clearToken, getToken, setToken } from './tokenStorage';

const AuthContext = React.createContext(null);

export function AuthProvider({ children }) {
  const [token, setTokenState] = React.useState(null);

  function hydrate() {
    const t = getToken();
    setTokenState(t);
  }

  function login(tokenValue) {
    setToken(tokenValue);
    setTokenState(tokenValue);
  }

  function logout() {
    clearToken();
    setTokenState(null);
  }

  return (
    <AuthContext.Provider value={{ token, hydrate, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  return ctx || { token: null, hydrate: () => {}, login: () => {}, logout: () => {} };
}


