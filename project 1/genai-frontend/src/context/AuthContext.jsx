import React, { createContext, useContext, useState, useEffect } from 'react';
import { getStorage, setStorage, removeStorage } from '../utils/storage';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(getStorage('genai_user', null));

    const login = (userData) => {
        setUser(userData);
        setStorage('genai_user', userData);
    };

    const logout = () => {
        setUser(null);
        removeStorage('genai_user');
    };

    const signup = (userData) => {
        // In a real app, this would call a backend. 
        // Here we just save the user.
        login(userData);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, signup }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
