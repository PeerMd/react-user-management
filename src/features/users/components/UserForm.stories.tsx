import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn, expect, userEvent, within } from "storybook/test";
import UserForm from "./UserForm";

const meta = {
  title: "Users/UserForm",
  component: UserForm,
  tags: ["autodocs"],
} satisfies Meta<typeof UserForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const CreateUser: Story = {
  args: {
    onSubmit: fn(),
    onCancel: fn(),
  },

  play: async ({ canvas, args }) => {
    // Enter user details
    await userEvent.type(canvas.getByLabelText("Full Name"), "Mohammed");

    await userEvent.type(
      canvas.getByLabelText("Email"),
      "mohammed@example.com",
    );

    await userEvent.type(canvas.getByLabelText("Role"), "Frontend Developer");

    // Submit the form
    await userEvent.click(canvas.getByRole("button", { name: "Add User" }));

    // Verify submitted data
    await expect(args.onSubmit).toHaveBeenCalledWith({
      name: "Mohammed",
      email: "mohammed@example.com",
      role: "Frontend Developer",
      status: "Active",
    });
  },
};

export const EditUser: Story = {
  args: {
    initialData: {
      id: 1,
      name: "Arun Kumar",
      email: "arun@example.com",
      role: "Frontend Developer",
      status: "Active",
    },
    onSubmit: fn(),
    onCancel: fn(),
  },
};

export const Validation: Story = {
  args: {
    onSubmit: fn(),
    onCancel: fn(),
  },

  play: async ({ canvas, args }) => {
    // Submit without entering any details
    await userEvent.click(canvas.getByRole("button", { name: "Add User" }));

    // Verify validation messages
    await expect(canvas.getByText("Name is required")).toBeInTheDocument();

    await expect(canvas.getByText("Email is required")).toBeInTheDocument();

    await expect(canvas.getByText("Role is required")).toBeInTheDocument();

    // Verify form was not submitted
    await expect(args.onSubmit).not.toHaveBeenCalled();
  },
};
