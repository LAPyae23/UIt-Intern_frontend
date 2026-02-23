import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserRole, User } from '@/types';

const AUTH_STORAGE_KEY = 'uit_intern_auth';

export interface AuthUserData {
  id: string;
  email: string;
  name?: string;
  accessToken?: string;
  refreshToken?: string;
}

interface StoredAuth {
  role: UserRole;
  user: User;
  accessToken?: string;
  refreshToken?: string;
}

interface RoleContextType {
  currentRole: UserRole | null;
  currentUser: User | null;
  isAuthenticated: boolean;
  accessToken: string | null;
  login: (role: UserRole, userData?: AuthUserData) => boolean;
  logout: () => void;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

function loadStoredAuth(): StoredAuth | null {
  try {
    const raw = sessionStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StoredAuth;
  } catch {
    return null;
  }
}

export function RoleProvider({ children }: { children: ReactNode }) {
  const [stored, setStored] = useState<StoredAuth | null>(() => loadStoredAuth());
  const currentRole = stored?.role ?? null;
  const currentUser = stored?.user ?? null;
  const isAuthenticated = !!stored;
  const accessToken = stored?.accessToken ?? null;

  useEffect(() => {
    if (stored) {
      sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(stored));
    } else {
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
    }
  }, [stored]);

  const login = (role: UserRole, userData?: AuthUserData): boolean => {
    const user: User = userData
      ? {
          id: userData.id,
          name: userData.name ?? userData.email,
          email: userData.email,
          role,
        }
      : { id: '', name: '', email: '', role };
    setStored({
      role,
      user,
      accessToken: userData?.accessToken,
      refreshToken: userData?.refreshToken,
    });
    return true;
  };

  const logout = () => {
    setStored(null);
  };

  return (
    <RoleContext.Provider value={{ currentRole, currentUser, isAuthenticated, accessToken, login, logout }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const context = useContext(RoleContext);
  if (context === undefined) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
}