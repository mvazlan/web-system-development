import { createContext, useContext, useEffect, useState } from "react";
import { authService } from "../services/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const token = window.localStorage.getItem("wsd_final_token");
    if (!token) {
      setChecking(false);
      return;
    }
    authService
      .profile()
      .then((savedUser) => setUser(savedUser))
      .catch(() => window.localStorage.removeItem("wsd_final_token"))
      .finally(() => setChecking(false));
  }, []);

  function signIn(response) {
    window.localStorage.setItem("wsd_final_token", response.token);
    setUser({ id: response.id, username: response.username });
  }

  function logout() {
    window.localStorage.removeItem("wsd_final_token");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, checking, signIn, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
