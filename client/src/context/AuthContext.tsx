import { createContext, useEffect, useState } from "react";
import api from "../api/axios";

interface User {
    _id: string;
    name: string;
    email: string;
}

interface AuthContextType {
    user: User | null;
    token: string | null;
    isLoading: boolean;
    login: (userData: User, token: string)=> void;
    logout: () => void;
     isAuthenticated: boolean;
}

const AuthContext = createContext< AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{children: React.ReactNode}> = ({children}) => {

    const [user, setUser] = useState<User | null>(null)
    const [token, setToken] = useState<String | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(()=>{
        const storedUser = localStorage.getItem("user")
        const storedToken = localStorage.getItem("token")

        if (storedUser && storedToken){
            setUser(JSON.parse(storedUser))
            setToken(storedToken)
            api.defaults.headers.common["Authorization"] = `Bearer ${storedToken}`
        }

        setIsLoading(false)
    },[])
}

