import axiosInstance from "../../../lib/axios";
import type {
  User,
  CreateUserPayload,
  UpdateUserPayload,
} from "../types/user.types";

const userService = {
  // GET: Fetch all users
  getUsers: async (): Promise<User[]> => {
    const response = await axiosInstance.get<User[]>("/users");
    return response.data;
  },

  // GET: Fetch a single user
  getUserById: async (id: number): Promise<User> => {
    const response = await axiosInstance.get<User>(`/users/${id}`);
    return response.data;
  },

  // POST: Create user
  createUser: async (data: CreateUserPayload): Promise<User> => {
    const response = await axiosInstance.post<User>("/users", data);
    return response.data;
  },

  // PUT: Update user
  updateUser: async (id: number, data: CreateUserPayload): Promise<User> => {
    const response = await axiosInstance.put<User>(`/users/${id}`, data);
    return response.data;
  },

  // PATCH: Partially update user
  patchUser: async (id: number, data: UpdateUserPayload): Promise<User> => {
    const response = await axiosInstance.patch<User>(`/users/${id}`, data);
    return response.data;
  },

  // DELETE: Delete user
  deleteUser: async (id: number): Promise<void> => {
    await axiosInstance.delete(`/users/${id}`);
  },
};

export default userService;
