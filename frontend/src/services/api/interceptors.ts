import axiosInstance from "./axiosInstance";
import { storageService } from "../storage/storageService";

axiosInstance.interceptors.request.use(
    (config) => {
        const token = storageService.getToken();

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            storageService.clearToken();

            // Authentication handling will be implemented
            // centrally when we build the auth module.
        }

        return Promise.reject(error);
    }
);