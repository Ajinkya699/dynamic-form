import apiClient from "../../../config/apiClient";

import type {
  LoginRequest,
  LoginResponse,
} from "../types/auth.types";

const AUTH_API = "/api/users/auth";

export const login = async (
  request: LoginRequest
): Promise<LoginResponse> => {
  const response = await apiClient.post<LoginResponse>(
    `${AUTH_API}/login`,
    request
  );

  return response.data;
};