import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    if (token && token !== "undefined") {
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        setUsuario({ email: payload.email });
      } catch {
        setUsuario(null);
      }
    } else {
      setUsuario(null);
    }
  }, [token]);

  function login(novoToken) {
    localStorage.setItem("token", novoToken);
    setToken(novoToken);
  }

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
    setUsuario(null);
  }

  const autenticado = !!token && token !== "undefined";

  return (
    <AuthContext.Provider value={{ token, usuario, autenticado, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
