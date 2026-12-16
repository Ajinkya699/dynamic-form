import axios from "axios";
import environment from "../../config/environment";

const axiosInstance = axios.create({
    baseURL: environment.apiBaseUrl,
    timeout: 30000,
    headers: {
        "Content-Type": "application/json",
    },
});

export default axiosInstance;