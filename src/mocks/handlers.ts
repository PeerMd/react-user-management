import { http, HttpResponse } from "msw";
import type {
  User,
  CreateUserPayload,
  UpdateUserPayload,
} from "../features/users/types/user.types";

// Temporary in-memory mock database
let users: User[] = [
  {
    id: 1,
    name: "Arun Kumar",
    email: "arun@example.com",
    role: "Frontend Developer",
    status: "Active",
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya@example.com",
    role: "UI Designer",
    status: "Inactive",
  },
  {
    id: 3,
    name: "Rahul Kumar",
    email: "rahul@example.com",
    role: "Backend Developer",
    status: "Active",
  },
];

export const handlers = [
  // GET: Fetch all users
  http.get("/api/users", () => {
    return HttpResponse.json(users);
  }),

  // GET: Fetch a single user
  http.get("/api/users/:id", ({ params }) => {
    const user = users.find((item) => item.id === Number(params.id));

    if (!user) {
      return HttpResponse.json({ message: "User not found" }, { status: 404 });
    }

    return HttpResponse.json(user);
  }),

  // POST: Create a user
  http.post("/api/users", async ({ request }) => {
    const payload = (await request.json()) as CreateUserPayload;

    const newUser: User = {
      ...payload,
      id: Date.now(),
    };

    users.push(newUser);

    return HttpResponse.json(newUser, { status: 201 });
  }),

  // PUT: Replace/update a user
  http.put("/api/users/:id", async ({ params, request }) => {
    const id = Number(params.id);
    const payload = (await request.json()) as CreateUserPayload;

    const index = users.findIndex((user) => user.id === id);

    if (index === -1) {
      return HttpResponse.json({ message: "User not found" }, { status: 404 });
    }

    const updatedUser: User = { ...payload, id };

    users[index] = updatedUser;

    return HttpResponse.json(updatedUser);
  }),

  // PATCH: Partially update a user
  http.patch("/api/users/:id", async ({ params, request }) => {
    const id = Number(params.id);
    const payload = (await request.json()) as UpdateUserPayload;

    const index = users.findIndex((user) => user.id === id);

    if (index === -1) {
      return HttpResponse.json({ message: "User not found" }, { status: 404 });
    }

    users[index] = { ...users[index], ...payload };

    return HttpResponse.json(users[index]);
  }),

  // DELETE: Remove a user
  http.delete("/api/users/:id", ({ params }) => {
    const id = Number(params.id);
    const index = users.findIndex((user) => user.id === id);

    if (index === -1) {
      return HttpResponse.json({ message: "User not found" }, { status: 404 });
    }

    users.splice(index, 1);

    return new HttpResponse(null, { status: 204 });
  }),
];
