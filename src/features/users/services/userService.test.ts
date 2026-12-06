import { describe, it, expect, beforeAll, afterAll, afterEach } from "vitest";
import { setupServer } from "msw/node";
import { http, HttpResponse } from "msw";
import userService from "./userService";
import type { User } from "../types/user.types";

const mockUsers: User[] = [
  {
    id: 1,
    name: "Arun Kumar",
    email: "arun@example.com",
    role: "Frontend Developer",
    status: "Active",
  },
];

const server = setupServer(
  http.get("/api/users", () => HttpResponse.json(mockUsers)),
);

// beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe("userService API integration", () => {
  it("fetches users through Axios and MSW", async () => {
    const users = await userService.getUsers();

    expect(users).toEqual(mockUsers);
    expect(users).toHaveLength(1);
  });
});
