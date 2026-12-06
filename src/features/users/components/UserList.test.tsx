import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import UserList from "./UserList";
import type { User } from "../types/user.types";

const sampleUsers: User[] = [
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
];

describe("UserList", () => {
  it("renders the user list", () => {
    render(
      <UserList users={sampleUsers} onEdit={vi.fn()} onDelete={vi.fn()} />,
    );

    expect(screen.getByText("Arun Kumar")).toBeInTheDocument();
    expect(screen.getByText("Priya Sharma")).toBeInTheDocument();
  });

  it("shows empty state when there are no users", () => {
    render(<UserList users={[]} onEdit={vi.fn()} onDelete={vi.fn()} />);

    expect(screen.getByText(/no users/i)).toBeInTheDocument();
  });

  it("calls onEdit with selected user", async () => {
    const user = userEvent.setup();
    const onEdit = vi.fn();

    render(<UserList users={sampleUsers} onEdit={onEdit} onDelete={vi.fn()} />);

    await user.click(screen.getAllByRole("button", { name: /edit/i })[0]);

    expect(onEdit).toHaveBeenCalledWith(sampleUsers[0]);
  });

  it("calls onDelete with selected user ID", async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();

    render(
      <UserList users={sampleUsers} onEdit={vi.fn()} onDelete={onDelete} />,
    );

    await user.click(screen.getAllByRole("button", { name: /delete/i })[0]);

    expect(onDelete).toHaveBeenCalledWith(1);
  });
});
