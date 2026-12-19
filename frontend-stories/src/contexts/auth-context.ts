import { createContext } from "react";

import authService from "../services/auth.service";

export type AuthUser = Awaited<ReturnType<typeof authService.getCurrentUser>>;

export type AuthContextValue = {
    user: AuthUser | null;
    isLoading: boolean;
    error: string | null;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | null>(null);