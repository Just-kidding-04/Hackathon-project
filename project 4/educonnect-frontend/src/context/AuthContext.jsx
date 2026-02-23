import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('edu_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (userData) => {
        const users = JSON.parse(localStorage.getItem('edu_users') || '[]');
        const existingUser = users.find(u => u.email === userData.email && u.password === userData.password);

        if (existingUser) {
            localStorage.setItem('edu_user', JSON.stringify(existingUser));
            setUser(existingUser);
            return { success: true };
        }
        return { success: false, message: 'Invalid credentials' };
    };

    const signup = (userData) => {
        const users = JSON.parse(localStorage.getItem('edu_users') || '[]');
        if (users.find(u => u.email === userData.email)) {
            return { success: false, message: 'Email already exists' };
        }

        const newUser = { ...userData, id: Date.now() };
        users.push(newUser);
        localStorage.setItem('edu_users', JSON.stringify(users));
        localStorage.setItem('edu_user', JSON.stringify(newUser));
        setUser(newUser);
        return { success: true };
    };

    const logout = () => {
        localStorage.removeItem('edu_user');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
