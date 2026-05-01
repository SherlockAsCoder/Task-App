import { createContext, useContext, useState, useCallback } from "react";
import type { ReactNode } from "react";
import api from "../api/axios";
import type { JwtPayload } from "../types";

interface AuthContextType {
    user: JwtPayload | null;
    login: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string, role: "user" | "admin") => Promise<void>;
    logout: () => void;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

function decodeToken(token: string): JwtPayload {
    return JSON.parse(atob(token.split(".")[1]));
}

function getStoredUser(): JwtPayload | null {
    const token = localStorage.getItem("token");
    if (!token) return null;
    try {
        const payload = decodeToken(token);
        if (payload.exp && payload.exp * 1000 < Date.now()) {
            localStorage.removeItem("token");
            return null;
        }
        return payload;
    } catch {
        return null;
    }
}

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<JwtPayload | null>(getStoredUser);
    const [loading, setLoading] = useState(false);

    const login = useCallback(async (email: string, password: string) => {
        setLoading(true);
        try {
            const { data } = await api.post<{ token: string }>("/auth/login", {
                email,
                password,
            });
            localStorage.setItem("token", data.token);
            setUser(decodeToken(data.token));
        } finally {
            setLoading(false);
        }
    }, []);

    const register = useCallback(
        async (name: string, email: string, password: string, role: "user" | "admin") => {
            setLoading(true);
            try {
                await api.post("/auth/register", { name, email, password, role });
            } finally {
                setLoading(false);
            }
        },
        [],
    );

    const logout = useCallback(() => {
        localStorage.removeItem("token");
        setUser(null);
    }, []);

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
    return ctx;
}