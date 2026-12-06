// import { useState } from "react";

// import type { User, CreateUserPayload } from "../types/user.types";

// // Temporary in-memory data.
// // In production, users would be fetched from a backend API.
// const initialUsers: User[] = [
//   {
//     id: 1,
//     name: "Arun Kumar",
//     email: "arun@example.com",
//     role: "Frontend Developer",
//     status: "Active",
//   },
//   {
//     id: 2,
//     name: "Priya Sharma",
//     email: "priya@example.com",
//     role: "UI Designer",
//     status: "Inactive",
//   },
//   {
//     id: 3,
//     name: "Rahul Kumar",
//     email: "rahul@example.com",
//     role: "Backend Developer",
//     status: "Active",
//   },
// ];

// export function useUsers() {
//   const [users, setUsers] = useState<User[]>(initialUsers);

//   // Add user
//   const addUser = (data: CreateUserPayload) => {
//     const newUser: User = {
//       ...data,
//       id: Date.now(),
//     };

//     setUsers((prev) => [...prev, newUser]);
//   };

//   // Update user
//   const updateUser = (id: number, data: CreateUserPayload) => {
//     setUsers((prev) =>
//       prev.map((user) => (user.id === id ? { ...data, id } : user)),
//     );
//   };

//   // Delete user
//   const deleteUser = (id: number) => {
//     setUsers((prev) => prev.filter((user) => user.id !== id));
//   };

//   return {
//     users,
//     addUser,
//     updateUser,
//     deleteUser,
//   };
// }

import { useEffect, useState } from "react";
import type { User, CreateUserPayload } from "../types/user.types";
import userService from "../services/userService";

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch users when the component first loads
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await userService.getUsers();
      setUsers(data);
    } catch {
      setError("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Create user
  const addUser = async (data: CreateUserPayload) => {
    try {
      const newUser = await userService.createUser(data);
      setUsers((prev) => [...prev, newUser]);
    } catch {
      setError("Failed to create user");
    }
  };

  // Update user
  const updateUser = async (id: number, data: CreateUserPayload) => {
    try {
      const updatedUser = await userService.updateUser(id, data);

      setUsers((prev) =>
        prev.map((user) => (user.id === id ? updatedUser : user)),
      );
    } catch {
      setError("Failed to update user");
    }
  };

  // Delete user
  const deleteUser = async (id: number) => {
    try {
      await userService.deleteUser(id);

      setUsers((prev) => prev.filter((user) => user.id !== id));
    } catch {
      setError("Failed to delete user");
    }
  };

  return {
    users,
    loading,
    error,
    addUser,
    updateUser,
    deleteUser,
    fetchUsers,
  };
}
