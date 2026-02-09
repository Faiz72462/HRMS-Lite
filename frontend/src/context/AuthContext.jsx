import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../api/axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [auth, setAuth] = useState({
        token: localStorage.getItem('access_token'),
        isAuthenticated: false,
        loading: true,
    });

    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem('access_token');
            if (token) {
                // Ideally verify token validity here or wait for 401 interceptor
                setAuth({ token, isAuthenticated: true, loading: false });
            } else {
                setAuth({ token: null, isAuthenticated: false, loading: false });
            }
        };
        checkAuth();
    }, []);

    const login = async (username, password) => {
        try {
            const response = await api.post('token/', { username, password });
            const { access, refresh } = response.data;
            localStorage.setItem('access_token', access);
            localStorage.setItem('refresh_token', refresh);
            setAuth({ token: access, isAuthenticated: true, loading: false });
            return { success: true };
        } catch (error) {
            return { success: false, message: 'Invalid credentials' };
        }
    };

    const logout = () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        setAuth({ token: null, isAuthenticated: false, loading: false });
    };

    return (
        <AuthContext.Provider value={{ auth, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
