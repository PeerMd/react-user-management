// import { renderHook, act } from "@testing-library/react";
// import { describe, it, expect } from "vitest";
// import { useUsers } from "./useUsers";

// describe("useUsers", () => {
//   it("returns initial users", () => {
//     const { result } = renderHook(() => useUsers());

//     expect(result.current.users).toHaveLength(3);
//   });

//   it("adds a new user", () => {
//     const { result } = renderHook(() => useUsers());

//     act(() => {
//       result.current.addUser({
//         name: "Mohammed",
//         email: "mohammed@example.com",
//         role: "Frontend Developer",
//         status: "Active",
//       });
//     });

//     expect(result.current.users).toHaveLength(4);
//     expect(result.current.users[3].name).toBe("Mohammed");
//   });

//   it("updates an existing user", () => {
//     const { result } = renderHook(() => useUsers());

//     act(() => {
//       result.current.updateUser(1, {
//         name: "Updated Arun",
//         email: "arun@example.com",
//         role: "React Developer",
//         status: "Active",
//       });
//     });

//     expect(result.current.users[0].name).toBe("Updated Arun");
//   });

//   it("deletes a user", () => {
//     const { result } = renderHook(() => useUsers());

//     act(() => {
//       result.current.deleteUser(1);
//     });

//     expect(result.current.users).toHaveLength(2);
//     expect(result.current.users.some((user) => user.id === 1)).toBe(false);
//   });
// });

import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act, waitFor } from "@testing-library/react";
import { useUsers } from "./useUsers";
import userService from "../services/userService";
import type { User } from "../types/user.types";

vi.mock("../services/userService", () => ({
  default: {
    getUsers: vi.fn(),
    createUser: vi.fn(),
    updateUser: vi.fn(),
    deleteUser: vi.fn(),
  },
}));

const mockUsers: User[] = [
  {
    id: 1,
    name: "Arun Kumar",
    email: "arun@example.com",
    role: "Frontend Developer",
    status: "Active",
  },
];

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(userService.getUsers).mockResolvedValue(mockUsers);
});

describe("useUsers", () => {
  it("fetches users on initial render", async () => {
    const { result } = renderHook(() => useUsers());

    await waitFor(() => {
      expect(result.current.users).toEqual(mockUsers);
      expect(result.current.loading).toBe(false);
    });

    expect(userService.getUsers).toHaveBeenCalledOnce();
  });

  it("adds a user", async () => {
    const newUser: User = {
      id: 2,
      name: "Priya Sharma",
      email: "priya@example.com",
      role: "UI Designer",
      status: "Active",
    };

    vi.mocked(userService.createUser).mockResolvedValue(newUser);

    const { result } = renderHook(() => useUsers());

    await waitFor(() => expect(result.current.loading).toBe(false));

    await act(async () => {
      await result.current.addUser({
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        status: newUser.status,
      });
    });

    expect(result.current.users).toHaveLength(2);
    expect(result.current.users[1]).toEqual(newUser);
  });

  it("updates a user", async () => {
    const updatedUser: User = {
      ...mockUsers[0],
      name: "Arun Updated",
    };

    vi.mocked(userService.updateUser).mockResolvedValue(updatedUser);

    const { result } = renderHook(() => useUsers());

    await waitFor(() => expect(result.current.loading).toBe(false));

    await act(async () => {
      await result.current.updateUser(1, {
        name: "Arun Updated",
        email: updatedUser.email,
        role: updatedUser.role,
        status: updatedUser.status,
      });
    });

    expect(result.current.users[0].name).toBe("Arun Updated");
  });

  it("deletes a user", async () => {
    vi.mocked(userService.deleteUser).mockResolvedValue(undefined);

    const { result } = renderHook(() => useUsers());

    await waitFor(() => expect(result.current.loading).toBe(false));

    await act(async () => {
      await result.current.deleteUser(1);
    });

    expect(result.current.users).toHaveLength(0);
    expect(userService.deleteUser).toHaveBeenCalledWith(1);
  });
});
