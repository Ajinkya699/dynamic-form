import { useState, useEffect } from "react";
import { createUser, getUsers } from "../services/userService";
import type { CreateUserRequest, User } from "../types/user.types";

export const useUsers = () => {

  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    fetchUsers();
  }, []);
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

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getUsers();

      setUsers(data);
    } catch (err) {
      setError("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };



  return {
    users,
    loading,
    error,
    addUser,
    fetchUsers
  };
};

