import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('ai_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (userData) => {
        const users = JSON.parse(localStorage.getItem('ai_users') || '[]');
        const existingUser = users.find(u => u.email === userData.email && u.password === userData.password);

        if (existingUser) {
            localStorage.setItem('ai_user', JSON.stringify(existingUser));
            setUser(existingUser);
            return { success: true };
        }
        return { success: false };
    };

    const signup = (userData) => {
        const users = JSON.parse(localStorage.getItem('ai_users') || '[]');
        if (users.find(u => u.email === userData.email)) return { success: false };

        const newUser = { ...userData, id: Date.now(), favorites: [] };
        users.push(newUser);
        localStorage.setItem('ai_users', JSON.stringify(users));
        localStorage.setItem('ai_user', JSON.stringify(newUser));
        setUser(newUser);
        return { success: true };
    };

    const logout = () => {
        localStorage.removeItem('ai_user');
        setUser(null);
    };

    const toggleFavorite = (toolId) => {
        if (!user) return;
        const favorites = user.favorites || [];
        const newFavorites = favorites.includes(toolId)
            ? favorites.filter(id => id !== toolId)
            : [...favorites, toolId];

        const updatedUser = { ...user, favorites: newFavorites };
        setUser(updatedUser);
        localStorage.setItem('ai_user', JSON.stringify(updatedUser));

        const users = JSON.parse(localStorage.getItem('ai_users') || '[]');
        const updatedUsers = users.map(u => u.id === user.id ? updatedUser : u);
        localStorage.setItem('ai_users', JSON.stringify(updatedUsers));
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, loading, toggleFavorite }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
