import apiClient from "../../../config/apiClient";

import type {
User,
CreateUserRequest,
UpdateUserRequest,
} from "../types/user.types";

const USER_API = "/api/users/users";

export const getUsers = async (): Promise<User[]> => {
const response = await apiClient.get<User[]>(USER_API);
return response.data;
};

export const createUser = async (
request: CreateUserRequest
): Promise<User> => {
const response = await apiClient.post<User>(
`${USER_API}/register`,
request
);

return response.data;
};

export const updateUser = async (
userId: number,
request: UpdateUserRequest
): Promise<User> => {
const response = await apiClient.put<User>(
`${USER_API}/${userId}`,
request
);

return response.data;
};