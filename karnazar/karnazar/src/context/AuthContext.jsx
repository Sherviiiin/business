import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

// eslint-disable-next-line react/prop-types
export function AuthProvider({ children }) {
  // توکن رو همون اول از localStorage می‌خونه
  const [token, setToken] = useState(() => localStorage.getItem("token") || null);

  // ذخیره توکن و آپدیت state
  const login = (newToken) => {
    setToken(newToken);
    localStorage.setItem("token", newToken);
  };

  // حذف توکن و آپدیت state
  const logout = () => {
    setToken(null);
    localStorage.removeItem("token");
  };

  // انتخاباً: اگر توکن تموم بشه یا logout بشه، اینجا می‌شه کاری کرد
  useEffect(() => {
    // مثال: چک تاریخ انقضای توکن
    // اگر expire شده logout();
  }, [token]);

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
