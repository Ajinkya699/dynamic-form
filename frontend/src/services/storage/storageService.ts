const TOKEN_KEY = "access_token";

export const storageService = {

    setToken(token: string): void {
        localStorage.setItem(TOKEN_KEY, token);
    },

    getToken(): string | null {
        return localStorage.getItem(TOKEN_KEY);
    },

    clearToken(): void {
        localStorage.removeItem(TOKEN_KEY);
    },

};