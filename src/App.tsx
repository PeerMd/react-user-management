import { useEffect, useState } from "react";
import { Users, UserPlus, X } from "lucide-react";

import Button from "./components/ui/Button";

import UserForm from "./features/users/components/UserForm";
import UserList from "./features/users/components/UserList";

import { useUsers } from "./features/users/hooks/useUsers";

import type {
  User,
  CreateUserPayload,
} from "./features/users/types/user.types";

function App() {
  const { users, loading, error, addUser, updateUser, deleteUser } = useUsers();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | undefined>();

  // Open Add User form
  const handleAdd = () => {
    setSelectedUser(undefined);
    setIsFormOpen(true);
  };

  // Open Edit User form
  const handleEdit = (user: User) => {
    setSelectedUser(user);
    setIsFormOpen(true);
  };

  // Add or Update User
  const handleSubmit = (data: CreateUserPayload) => {
    if (selectedUser) {
      updateUser(selectedUser.id, data);
    } else {
      addUser(data);
    }

    handleCancel();
  };

  // Delete User
  const handleDelete = (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this user?",
    );

    if (confirmed) {
      deleteUser(id);
    }
  };

  // Close form
  const handleCancel = () => {
    setIsFormOpen(false);
    setSelectedUser(undefined);
  };
  useEffect(() => {
    if (!isFormOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleCancel();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFormOpen]);
  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="mx-auto max-w-6xl">
        {/* Page Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              User Management
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage and organize your users.
            </p>
          </div>

          <Button onClick={handleAdd}>
            <UserPlus size={18} />
            Add User
          </Button>
        </div>

        {/* User Summary */}
        <div className="mb-6 rounded-xl border border-gray-200 bg-white p-6">
          <div className="flex items-center gap-3">
            <Users size={24} className="text-blue-600" />

            <div>
              <p className="text-sm text-gray-500">Total Users</p>

              <h2 className="text-2xl font-bold text-gray-900">
                {users.length}
              </h2>
            </div>
          </div>
        </div>

        {/* User List */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-6">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">
            All Users
          </h2>

          {loading ? (
            <p className="py-8 text-center">Loading users...</p>
          ) : error ? (
            <p className="py-8 text-center text-red-500">{error}</p>
          ) : (
            <UserList
              users={users}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </div>

        {/* User Form Modal */}
        {isFormOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="user-form-title"
              className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
            >
              <div className="mb-6 flex items-center justify-between">
                <h2
                  id="user-form-title"
                  className="text-lg font-semibold text-gray-900"
                >
                  {selectedUser ? "Edit User" : "Add New User"}
                </h2>

                <button
                  type="button"
                  onClick={handleCancel}
                  aria-label="Close form"
                  className="rounded-md p-1 text-gray-500 hover:bg-gray-100"
                >
                  <X size={20} />
                </button>
              </div>

              <UserForm
                initialData={selectedUser}
                onSubmit={handleSubmit}
                onCancel={handleCancel}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
