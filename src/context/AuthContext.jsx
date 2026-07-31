import { createContext, useContext, useCallback } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const AuthContext = createContext(null);

const DEFAULT_USER = null;

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage("learnhub_user", DEFAULT_USER);
  const [users, setUsers] = useLocalStorage("learnhub_users", []);

  const register = useCallback(
    ({ name, email, password }) => {
      const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
      if (exists) {
        return { success: false, message: "An account with this email already exists." };
      }
      const newUser = {
        id: `u-${Date.now()}`,
        name,
        email,
        password, // NOTE: demo-only, plaintext storage is fine for a local-storage mock app
        avatar: `https://i.pravatar.cc/150?u=${encodeURIComponent(email)}`,
        title: "Lifelong Learner",
        bio: "",
        joinedAt: new Date().toISOString(),
      };
      setUsers([...users, newUser]);
      const { password: _pw, ...safeUser } = newUser;
      setUser(safeUser);
      return { success: true };
    },
    [users, setUsers, setUser]
  );

  const login = useCallback(
    ({ email, password, remember }) => {
      const found = users.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );
      if (!found) {
        return { success: false, message: "Invalid email or password." };
      }
      const { password: _pw, ...safeUser } = found;
      setUser(safeUser);
      if (remember) {
        window.localStorage.setItem("learnhub_remember", email);
      } else {
        window.localStorage.removeItem("learnhub_remember");
      }
      return { success: true };
    },
    [users, setUser]
  );

  const logout = useCallback(() => {
    setUser(null);
  }, [setUser]);

  const updateProfile = useCallback(
    (updates) => {
      if (!user) return;
      const updated = { ...user, ...updates };
      setUser(updated);
      setUsers(users.map((u) => (u.id === user.id ? { ...u, ...updates } : u)));
    },
    [user, users, setUser, setUsers]
  );

  const value = { user, isAuthenticated: !!user, login, register, logout, updateProfile };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
