import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Input from "./Input";

describe("Input", () => {
  it("renders input with label", () => {
    render(<Input label="Full Name" />);

    expect(screen.getByLabelText("Full Name")).toBeInTheDocument();
  });

  it("displays placeholder", () => {
    render(<Input label="Email" placeholder="Enter email" />);

    expect(screen.getByPlaceholderText("Enter email")).toBeInTheDocument();
  });

  it("displays validation error", () => {
    render(<Input label="Email" error="Email is required" />);

    expect(screen.getByText("Email is required")).toBeInTheDocument();
  });

  it("can be disabled", () => {
    render(<Input label="Email" disabled />);

    expect(screen.getByLabelText("Email")).toBeDisabled();
  });
});
