export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: "Active" | "Inactive";
}

export type CreateUserPayload = Omit<User, "id">;

export type UpdateUserPayload = Partial<CreateUserPayload>;
