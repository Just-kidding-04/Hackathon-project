import React, { createContext, useContext, useState, useEffect } from 'react';
import { storage } from '../utils/storage';
const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => { const a = storage.getAuth(); if (a) setUser(a); setLoading(false); }, []);
    const login = (d) => { const u = { ...d, id: 'u_' + Date.now() }; setUser(u); storage.setAuth(u); return u; };
    const signup = (d) => { const u = { ...d, id: 'u_' + Date.now() }; setUser(u); storage.setAuth(u); return u; };
    const logout = () => { setUser(null); storage.clearAuth(); };
    return <AuthContext.Provider value={{ user, login, signup, logout, loading }}>{children}</AuthContext.Provider>;
};
export const useAuth = () => useContext(AuthContext);
