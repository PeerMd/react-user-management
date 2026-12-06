import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import UserForm from "./UserForm";

describe("UserForm", () => {
  it("renders all form fields", () => {
    render(<UserForm onSubmit={vi.fn()} onCancel={vi.fn()} />);

    expect(screen.getByLabelText("Full Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Role")).toBeInTheDocument();
    expect(screen.getByLabelText("Status")).toBeInTheDocument();
  });

  it("shows validation errors when submitted empty", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(<UserForm onSubmit={onSubmit} onCancel={vi.fn()} />);

    await user.click(screen.getByRole("button", { name: "Add User" }));

    expect(screen.getByText("Name is required")).toBeInTheDocument();
    expect(screen.getByText("Email is required")).toBeInTheDocument();
    expect(screen.getByText("Role is required")).toBeInTheDocument();

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("submits valid form data", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(<UserForm onSubmit={onSubmit} onCancel={vi.fn()} />);

    await user.type(screen.getByLabelText("Full Name"), "Mohammed");
    await user.type(screen.getByLabelText("Email"), "mohammed@example.com");
    await user.type(screen.getByLabelText("Role"), "Frontend Developer");

    await user.click(screen.getByRole("button", { name: "Add User" }));

    expect(onSubmit).toHaveBeenCalledWith({
      name: "Mohammed",
      email: "mohammed@example.com",
      role: "Frontend Developer",
      status: "Active",
    });
  });

  it("displays existing user data in edit mode", () => {
    render(
      <UserForm
        initialData={{
          id: 1,
          name: "Arun Kumar",
          email: "arun@example.com",
          role: "Frontend Developer",
          status: "Active",
        }}
        onSubmit={vi.fn()}
        onCancel={vi.fn()}
      />,
    );

    expect(screen.getByLabelText("Full Name")).toHaveValue("Arun Kumar");

    expect(
      screen.getByRole("button", { name: "Update User" }),
    ).toBeInTheDocument();
  });

  it("calls onCancel when Cancel is clicked", async () => {
    const user = userEvent.setup();
    const onCancel = vi.fn();

    render(<UserForm onSubmit={vi.fn()} onCancel={onCancel} />);

    await user.click(screen.getByRole("button", { name: "Cancel" }));

    expect(onCancel).toHaveBeenCalledTimes(1);
  });
});
