const API_ENDPOINTS = {

    AUTH: {
        LOGIN: "/api/auth/login",
    },

    USERS: {
        BASE: "/api/users",
        BY_ID: (id: number) => `/api/users/${id}`,
    },

    FORMS: {
        BASE: "/api/forms",
        BY_ID: (id: number) => `/api/forms/${id}`,
    },

    SUBMISSIONS: {
        BASE: "/api/submissions",
        BY_ID: (id: number) => `/api/submissions/${id}`,
    },

};

export default API_ENDPOINTS;