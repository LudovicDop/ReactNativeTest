import { createContext, useContext, useState, ReactNode } from "react";

export interface User {
  id: string;
  name: string;
  email: string;
  username: string;
  profileImage?: string;
  onboardingCompleted?: boolean;
}

interface AuthContextType {
  user: User | null;
  signUp: (email: string, password: string, username: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({children}: {children: ReactNode}) => {
  const [user, setUser] = useState<User | null>(null);
  
  const signIn = async (email: string, password: string) => {};

  const signUp = async (email: string, password: string, username: string) => {
    try {
      const response = await fetch("http://172.20.10.11:8080/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          login: username,
          password: password,
        }),
      });
      
      const data = await response.json();
      console.log(data);
    } catch (error) {
      console.log("fdp");
      console.log(error);
    }
  };
  return <AuthContext.Provider value={{ user, signUp }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("must be inside the provider.");
  }
  return context;
};
