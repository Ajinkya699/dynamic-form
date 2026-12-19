import { useState } from "react";
import { createUser } from "../services/userService";
import type { CreateUserRequest, User } from "../types/user.types";

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addUser = async (request: CreateUserRequest) => {
    try {
      setLoading(true);
      setError(null);

      const newUser = await createUser(request);

      setUsers((previousUsers) => [...previousUsers, newUser]);

      return newUser;
    } catch (err) {
      setError("Failed to create user");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    users,
    loading,
    error,
    addUser,
  };
};