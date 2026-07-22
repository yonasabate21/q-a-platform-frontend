import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(null);

  // Load user from localStorage (optional)
  useEffect(() => {
    if (token) {
      setUser({}); // you can decode token later
    }
  }, [token]);

  const login = (tokenData) => {
    localStorage.setItem("token", tokenData);
    setToken(tokenData);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;