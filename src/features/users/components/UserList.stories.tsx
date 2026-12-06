import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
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
  {
    id: 3,
    name: "Rahul Kumar",
    email: "rahul@example.com",
    role: "Backend Developer",
    status: "Active",
  },
];

const meta = {
  title: "Users/UserList",
  component: UserList,
  tags: ["autodocs"],
} satisfies Meta<typeof UserList>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    users: sampleUsers,
    onEdit: fn(),
    onDelete: fn(),
  },
};

export const Empty: Story = {
  args: {
    users: [],
    onEdit: fn(),
    onDelete: fn(),
  },
};
