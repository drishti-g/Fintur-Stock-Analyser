import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';

export interface Transaction {
  id: string;
  type: 'add' | 'spend';
  amount: number;
  reason: string;
  date: number;
}

export interface UserProfile {
  name: string;
  age: string;
  occupation: string;
  goal: string;
}

interface AuthContextType {
  isLoggedIn: boolean;
  credits: number;
  hasProfile: boolean;
  userProfile: UserProfile | null;
  transactions: Transaction[];
  login: () => void;
  logout: () => void;
  setHasProfile: (val: boolean, profileData?: UserProfile) => void;
  deductCredits: (amount: number, reason?: string) => boolean;
  addCredits: (amount: number, reason?: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem('auth_loggedIn') === 'true');
  const [credits, setCredits] = useState(() => parseInt(localStorage.getItem('auth_credits') || '0', 10));
  const [hasProfile, setHasProfileState] = useState(() => localStorage.getItem('auth_hasProfile') === 'true');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('auth_userProfile');
    return saved ? JSON.parse(saved) : null;
  });
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('auth_tx');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('auth_loggedIn', String(isLoggedIn));
    localStorage.setItem('auth_credits', String(credits));
    localStorage.setItem('auth_hasProfile', String(hasProfile));
    localStorage.setItem('auth_userProfile', JSON.stringify(userProfile));
    localStorage.setItem('auth_tx', JSON.stringify(transactions));
  }, [isLoggedIn, credits, hasProfile, userProfile, transactions]);

  const login = () => {
    setIsLoggedIn(true);
    setCredits((prev) => {
      if (prev === 0 && transactions.length === 0) {
        setTransactions([{ id: Math.random().toString(), type: 'add', amount: 50, reason: 'Sign up Bonus', date: Date.now() }]);
        return 50;
      }
      return prev;
    }); 
  };

  const logout = () => {
    setIsLoggedIn(false);
    setCredits(0);
    setHasProfileState(false);
    setUserProfile(null);
    setTransactions([]);
    localStorage.removeItem('stock_history');
    localStorage.removeItem('advisor_history');
  };

  const setHasProfile = (val: boolean, profileData?: UserProfile) => {
    setHasProfileState(val);
    if (profileData) {
      setUserProfile(profileData);
    }
  }

  const deductCredits = (amount: number, reason: string = 'Service usage') => {
    if (credits >= amount) {
      setCredits((prev) => prev - amount);
      setTransactions(prev => [{ id: Math.random().toString(), type: 'spend', amount, reason, date: Date.now() }, ...prev]);
      return true;
    }
    return false;
  };

  const addCredits = (amount: number, reason: string = 'Purchased Credits') => {
    setCredits((prev) => prev + amount);
    setTransactions(prev => [{ id: Math.random().toString(), type: 'add', amount, reason, date: Date.now() }, ...prev]);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, credits, hasProfile, userProfile, transactions, login, logout, setHasProfile, deductCredits, addCredits }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
