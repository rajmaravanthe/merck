import React, { createContext, useContext, useState, ReactNode } from "react";
import { User, UserRole } from "@/src/types";

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  canEdit: () => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demonstration
const mockUsers: User[] = [
  {
    id: "1",
    name: "John Admin",
    email: "admin@merck.com",
    role: "Admin",
    department: "Clinical Development",
  },
  {
    id: "2",
    name: "Jane Manager",
    email: "manager@merck.com",
    role: "Portfolio Manager",
    department: "Portfolio Management",
  },
  {
    id: "3",
    name: "Bob Editor",
    email: "editor@merck.com",
    role: "Editor",
    department: "Clinical Operations",
  },
  {
    id: "4",
    name: "Alice Viewer",
    email: "viewer@merck.com",
    role: "Viewer",
    department: "Regulatory Affairs",
  },
];

export const AuthProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(() => {
    // Default to Portfolio Manager for demo purposes
    return mockUsers[1];
  });

  const login = async (email: string, password: string): Promise<void> => {
    // Mock login - in production, this would call an API
    const foundUser = mockUsers.find((u) => u.email === email);
    if (foundUser) {
      setUser(foundUser);
    } else {
      throw new Error("Invalid credentials");
    }
  };

  const logout = () => {
    setUser(null);
  };

  const canEdit = (): boolean => {
    if (!user) return false;
    return ["Admin", "Portfolio Manager", "Editor"].includes(user.role);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, canEdit }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
