import {
createContext,
useContext,
useState,
type ReactNode,
} from "react";

import type {
LoginRequest,
LoginResponse,
} from "../features/auth/types/auth.types";

import { login as loginApi } from "../features/auth/services/authService";

interface AuthContextType {
token: string | null;
isAuthenticated: boolean;
login: (request: LoginRequest) => Promise<void>;
logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
const [token, setToken] = useState<string | null>(
localStorage.getItem("token")
);

const login = async (request: LoginRequest): Promise<void> => {
const response: LoginResponse = await loginApi(request);

localStorage.setItem("token", response.token);

setToken(response.token);

};

const logout = () => {
localStorage.removeItem("token");
setToken(null);
};

const value: AuthContextType = {
token,
isAuthenticated: !!token,
login,
logout,
};

return (
<AuthContext.Provider value={value}>
{children}
</AuthContext.Provider>
);
};

export const useAuth = (): AuthContextType => {
const context = useContext(AuthContext);

if (!context) {
throw new Error("useAuth must be used within AuthProvider");
}

return context;
};