import React, { createContext, useContext, useState, useEffect } from 'react';
import type { UserProfile } from '../types';
import { api } from '../services/api';

interface AuthContextType {
  user: UserProfile | null;
  token: string | null;
  isLoading: boolean;
  signIn: (email: string, password?: string) => Promise<void>;
  signUp: (email: string, fullName: string, password?: string) => Promise<void>;
  updateUserData: (profileData: Partial<UserProfile>) => void;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('careerai_user');
    return saved ? JSON.parse(saved) : {
      id: 'usr_mock_123',
      email: 'alex.morgan@example.com',
      fullName: 'Alex Morgan',
      targetRole: 'Senior Frontend Engineer',
      experienceLevel: 'Senior (5-8 yrs)',
      location: 'San Francisco, CA',
      bio: 'Passionate Frontend Engineer with 6 years of experience building modern web apps.'
    };
  });

  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('careerai_token') || 'mock_jwt_token_123';
  });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('careerai_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('careerai_user');
    }
  }, [user]);

  useEffect(() => {
    if (token) {
      localStorage.setItem('careerai_token', token);
    } else {
      localStorage.removeItem('careerai_token');
    }
  }, [token]);

  const signIn = async (email: string, password?: string) => {
    setIsLoading(true);
    try {
      const res = await api.login(email, password);
      if (res && res.user && res.token) {
        setUser({
          id: res.user.id || `usr_${Date.now()}`,
          email: res.user.email || email,
          fullName: res.user.fullName || res.user.full_name || email.split('@')[0],
          targetRole: res.user.targetRole || 'Software Engineer',
          experienceLevel: res.user.experienceLevel || 'Mid-Level',
          location: res.user.location || 'Remote',
          bio: res.user.bio || 'CareerAI Platform User'
        });
        setToken(res.token);
      }
    } catch {
      const newUser: UserProfile = {
        id: `usr_${Date.now()}`,
        email,
        fullName: email.split('@')[0].replace('.', ' '),
        targetRole: 'Software Engineer',
        experienceLevel: 'Mid-Level',
        location: 'Remote',
        bio: 'CareerAI Platform User'
      };
      setUser(newUser);
      setToken(`jwt_${Date.now()}`);
    } finally {
      setIsLoading(false);
    }
  };

  const signUp = async (email: string, fullName: string, password?: string) => {
    setIsLoading(true);
    try {
      const res = await api.signup(email, fullName, password);
      if (res && res.user && res.token) {
        setUser({
          id: res.user.id || `usr_${Date.now()}`,
          email: res.user.email || email,
          fullName: res.user.fullName || res.user.full_name || fullName,
          targetRole: res.user.targetRole || 'Software Engineer',
          experienceLevel: res.user.experienceLevel || 'Mid-Level',
          location: res.user.location || 'Remote',
          bio: res.user.bio || 'CareerAI Platform User'
        });
        setToken(res.token);
      }
    } catch {
      const newUser: UserProfile = {
        id: `usr_${Date.now()}`,
        email,
        fullName,
        targetRole: 'Software Engineer',
        experienceLevel: 'Mid-Level',
        location: 'Remote',
        bio: 'CareerAI Platform User'
      };
      setUser(newUser);
      setToken(`jwt_${Date.now()}`);
    } finally {
      setIsLoading(false);
    }
  };

  const updateUserData = (profileData: Partial<UserProfile>) => {
    setUser((prev) => (prev ? { ...prev, ...profileData } : (profileData as UserProfile)));
  };

  const signOut = async () => {
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, isLoading, signIn, signUp, updateUserData, signOut }}>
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
