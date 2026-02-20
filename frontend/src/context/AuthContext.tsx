"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '@/lib/axios';

interface User {
    _id: string;
    name: string;
    email: string;
    role: 'Student' | 'TPO' | 'Alumni';
}

interface AuthContextType {
    user: User | null;
    profile: any | null;
    token: string | null;
    login: (data: any) => Promise<void>;
    register: (data: any) => Promise<void>;
    logout: () => void;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [profile, setProfile] = useState<any | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const savedToken = localStorage.getItem('token');
        if (savedToken) {
            setToken(savedToken);
            fetchUser();
        } else {
            setLoading(false);
        }
    }, []);

    const fetchUser = async () => {
        try {
            const res = await api.get('/auth/me');
            setUser(res.data.user);
            setProfile(res.data.profile);
        } catch (error) {
            console.error(error);
            localStorage.removeItem('token');
            setToken(null);
        } finally {
            setLoading(false);
        }
    };

    const login = async (credentials: any) => {
        const res = await api.post('/auth/login', credentials);
        const { token, ...userData } = res.data;
        localStorage.setItem('token', token);
        setToken(token);
        setUser(userData);
        await fetchUser();
    };

    const register = async (userData: any) => {
        const res = await api.post('/auth/register', userData);
        const { token, ...newUserData } = res.data;
        localStorage.setItem('token', token);
        setToken(token);
        setUser(newUserData);
        await fetchUser();
    };

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
        setProfile(null);
        window.location.href = '/login';
    };

    return (
        <AuthContext.Provider value={{ user, profile, token, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
