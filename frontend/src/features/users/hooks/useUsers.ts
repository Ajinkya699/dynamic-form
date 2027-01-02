import { useState, useEffect } from "react";
import { createUser, getUsers, updateUser, deleteUser } from "../services/userService";
import type { CreateUserRequest, UpdateUserRequest, User } from "../types/user.types";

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

  const editUser = async (
    userId: number,
    request: UpdateUserRequest
  ) => {
    try {
      setLoading(true);
      setError(null);

      const updatedUser = await updateUser(userId, request);

      setUsers((previousUsers) =>
        previousUsers.map((user) =>
          user.id === userId ? updatedUser : user
        )
      );

      return updatedUser;

    } catch (err) {
      setError("Failed to update user");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const removeUser = async (userId: number) => {
    try {
      setLoading(true);
      setError(null);

      await deleteUser(userId);

      setUsers((previousUsers) =>
        previousUsers.filter((user) => user.id !== userId)
      );

    } catch (err) {
      setError("Failed to delete user");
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
    fetchUsers,
    editUser,
    removeUser
  };
};

