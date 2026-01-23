import React, { createContext, useContext, useState, ReactNode } from 'react';
import { UserRole, User } from '@/types';

interface RoleContextType {
  currentRole: UserRole | null;
  currentUser: User | null;
  isAuthenticated: boolean;
  login: (role: UserRole, password: string) => boolean;
  logout: () => void;
}

const mockUsers: Record<UserRole, User> = {
  student: {
    id: '1',
    name: 'Alex Johnson',
    email: 'alex.johnson@university.edu',
    role: 'student',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
  },
  company: {
    id: '2',
    name: 'TechCorp Inc.',
    email: 'hr@techcorp.com',
    role: 'company',
    avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=TechCorp',
  },
  admin: {
    id: '3',
    name: 'System Admin',
    email: 'admin@internship.edu',
    role: 'admin',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
  },
};

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export function RoleProvider({ children }: { children: ReactNode }) {
  const [currentRole, setCurrentRole] = useState<UserRole | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const currentUser = currentRole ? mockUsers[currentRole] : null;

  const login = (role: UserRole, password: string) => {
    // Password check (Default: 123456)
    if (password === "123456") {
      setCurrentRole(role);
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentRole(null);
    setIsAuthenticated(false);
  };

  return (
    <RoleContext.Provider value={{ currentRole, currentUser, isAuthenticated, login, logout }}>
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