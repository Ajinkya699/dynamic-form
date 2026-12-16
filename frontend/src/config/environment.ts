const environment = {
    apiBaseUrl: import.meta.env.VITE_API_BASE_URL,
    appName: import.meta.env.VITE_APP_NAME,
};

if (!environment.apiBaseUrl) {
    throw new Error("API base URL is not configured");
}

export default environment;