import { createContext, useContext, useEffect, useState } from "react";
import { api, post } from "../services/api";
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (localStorage.getItem("skillsync_token")) api("/auth/me").then(d => setUser(d.user)).catch(() => localStorage.removeItem("skillsync_token")).finally(() => setLoading(false));
    else setLoading(false);
  }, []);
  async function authenticate(path, payload) {
    const data = await post(path, payload);
    localStorage.setItem("skillsync_token", data.token); setUser(data.user); return data.user;
  }
  async function googleLogin(credential) {
    const data = await post("/auth/google", { credential });
    localStorage.setItem("skillsync_token", data.token); setUser(data.user);
  }
  function logout() { localStorage.removeItem("skillsync_token"); setUser(null); }
  return <AuthContext.Provider value={{ user, loading, authenticate, googleLogin, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
