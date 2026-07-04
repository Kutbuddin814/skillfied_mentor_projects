import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Defensive parser block to prevent app crashes when cookies or tracking tokens refresh
  const [user, setUser] = useState(() => {
    try {
      const persistedUser = localStorage.getItem("user");
      return persistedUser ? JSON.parse(persistedUser) : null;
    } catch (error) {
      console.error("STATE_HYDRATION_FAILURE [AUTH]:", error);
      return null;
    }
  });

  const login = (data) => {
    try {
      localStorage.setItem("user", JSON.stringify(data));
      setUser(data);
    } catch (error) {
      console.error("STATE_COMMIT_EXCEPTION [AUTH_LOGIN]:", error);
    }
  };

  const logout = () => {
    try {
      localStorage.removeItem("user");
      localStorage.removeItem("token"); // Automatically flushes authentication token strings
      setUser(null);
    } catch (error) {
      console.error("STATE_FLUSH_EXCEPTION [AUTH_LOGOUT]:", error);
    }
  };

  // Utility hook helper variables for cleaner conditional rendering checks across files
  const isAdmin = user?.role === "admin";
  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isAdmin,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};