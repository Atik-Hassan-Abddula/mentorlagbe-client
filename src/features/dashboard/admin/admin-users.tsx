
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Crown,
  GraduationCap,
  LoaderCircle,
  Pencil,
  RefreshCw,
  Search,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { useAuth } from "@/features/auth";
import {
  getAllUsers,
  updateUserRole,
  type AdminUser,
  type AdminUserRole,
} from "@/features/users/api";

type RoleFilter = "all" | "student" | "tutor" | "admin";

export function AdminUsers() {
  const router = useRouter();
  const { user, role, token, isAuthenticated, isLoading } = useAuth();

  const [users, setUsers] = useState<AdminUser[]>([]);
  const [isFetching, setIsFetching] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("all");

  const [editingUser, setEditingUser] = useState<AdminUser | null>(null);
  const [selectedRole, setSelectedRole] =
    useState<AdminUserRole>("student");
  const [isUpdatingRole, setIsUpdatingRole] = useState(false);
  const [roleError, setRoleError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }

    if (role === "student") {
      router.replace("/dashboard/student");
      return;
    }

    if (role === "tutor") {
      router.replace("/dashboard/tutor");
      return;
    }

    if (role !== "admin") {
      router.replace("/");
    }
  }, [isLoading, isAuthenticated, role, router]);

  const loadUsers = useCallback(async () => {
    if (!token) {
      setError("Authentication token is missing. Please sign in again.");
      setIsFetching(false);
      return;
    }

    setIsFetching(true);
    setError(null);

    try {
      const data = await getAllUsers(token);
      setUsers(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not load users. Please try again.",
      );
    } finally {
      setIsFetching(false);
    }
  }, [token]);

  useEffect(() => {
    if (!isLoading && isAuthenticated && role === "admin" && token) {
      void loadUsers();
    }
  }, [isLoading, isAuthenticated, role, token, loadUsers]);

  const counts = useMemo(
    () => ({
      total: users.length,
      students: users.filter((item) => item.role === "student").length,
      tutors: users.filter((item) => item.role === "tutor").length,
      admins: users.filter((item) => item.role === "admin").length,
    }),
    [users],
  );

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return users.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(query) ||
        item.email.toLowerCase().includes(query);

      const matchesRole =
        roleFilter === "all" || item.role === roleFilter;

      return matchesSearch && matchesRole;
    });
  }, [users, search, roleFilter]);

  const openRoleEditor = (item: AdminUser) => {
    setEditingUser(item);
    setSelectedRole(item.role);
    setRoleError(null);
    setNotice(null);
  };

  const closeRoleEditor = () => {
    if (isUpdatingRole) return;

    setEditingUser(null);
    setRoleError(null);
  };

  const handleUpdateRole = async () => {
    if (!editingUser || !token) {
      setRoleError("Authentication token is missing. Please sign in again.");
      return;
    }

    if (selectedRole === editingUser.role) {
      setRoleError("Please select a different role.");
      return;
    }

    setIsUpdatingRole(true);
    setRoleError(null);
    setNotice(null);

    try {
      const response = await updateUserRole(
        editingUser.id,
        selectedRole,
        token,
      );

      setUsers((currentUsers) =>
        currentUsers.map((item) =>
          item.id === response.data.id ? response.data : item,
        ),
      );

      setNotice(
        `${response.data.name}'s role was updated to ${response.data.role}.`,
      );

      setEditingUser(null);
    } catch (err) {
      setRoleError(
        err instanceof Error
          ? err.message
          : "Could not update user role. Please try again.",
      );
    } finally {
      setIsUpdatingRole(false);
    }
  };

  if (isLoading || !isAuthenticated || !user || role !== "admin") {
    return (
      <main className="flex flex-1 items-center justify-center py-16">
        <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
          <LoaderCircle className="size-5 animate-spin text-blue-600" />
          Checking admin access...
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-slate-50 px-4 py-10 dark:bg-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 flex items-center gap-2 text-blue-600">
              <ShieldCheck className="size-5" />
              <span className="text-sm font-semibold">Admin Panel</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              User Management
            </h1>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              View and monitor all registered MentorLagbe users.
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            disabled={isFetching}
            onClick={() => void loadUsers()}
            className="gap-2 self-start"
          >
            <RefreshCw
              className={`size-4 ${isFetching ? "animate-spin" : ""}`}
            />
            Refresh Users
          </Button>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <SummaryCard title="Total Users" count={counts.total} icon={Users} />
          <SummaryCard
            title="Students"
            count={counts.students}
            icon={GraduationCap}
          />
          <SummaryCard title="Tutors" count={counts.tutors} icon={Users} />
          <SummaryCard
            title="Administrators"
            count={counts.admins}
            icon={ShieldCheck}
          />
        </section>

        <Card className="rounded-2xl border-slate-200 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <CardHeader>
            <CardTitle className="text-xl">Registered Users</CardTitle>
            <CardDescription>
              Search users and filter them by account role.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5">
            <div className="flex flex-col gap-3 md:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search by name or email..."
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:ring-blue-950"
                />
              </div>

              <select
                value={roleFilter}
                onChange={(event) =>
                  setRoleFilter(event.target.value as RoleFilter)
                }
                className="h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                aria-label="Filter users by role"
              >
                <option value="all">All Roles</option>
                <option value="student">Students</option>
                <option value="tutor">Tutors</option>
                <option value="admin">Admins</option>
              </select>
            </div>

            {notice && (
              <div
                role="status"
                className="rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700 dark:border-green-900 dark:bg-green-950/30 dark:text-green-300"
              >
                {notice}
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-2">
                  <AlertCircle className="size-5 shrink-0" />
                  {error}
                </div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => void loadUsers()}
                >
                  Try Again
                </Button>
              </div>
            )}

            {isFetching ? (
              <div className="flex min-h-48 items-center justify-center gap-3 text-sm text-slate-500">
                <LoaderCircle className="size-5 animate-spin text-blue-600" />
                Loading registered users...
              </div>
            ) : !error && filteredUsers.length === 0 ? (
              <div className="flex min-h-48 flex-col items-center justify-center text-center">
                <Users className="mb-3 size-10 text-slate-300" />
                <h3 className="font-semibold text-slate-800 dark:text-white">
                  No users found
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Try changing your search or role filter.
                </p>
              </div>
            ) : !error ? (
              <>
                <div className="text-sm text-slate-500 dark:text-slate-400">
                  Showing {filteredUsers.length} of {users.length} users
                </div>

                <div className="overflow-x-auto overscroll-x-contain rounded-xl border border-slate-200 [scrollbar-width:thin] dark:border-slate-800">
                  <table className="w-full min-w-[850px] text-left text-sm">
                    <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                      <tr>
                        <th className="px-5 py-4 font-semibold">User</th>
                        <th className="px-5 py-4 font-semibold">Email</th>
                        <th className="px-5 py-4 font-semibold">Role</th>
                        <th className="px-5 py-4 font-semibold">Plan</th>
                        <th className="px-5 py-4 text-right font-semibold">
                          Actions
                        </th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {filteredUsers.map((item) => {
                        const isCurrentAdmin = item.id === user.id;

                        return (
                          <tr
                            key={item.id}
                            className="transition hover:bg-slate-50 dark:hover:bg-slate-800/50"
                          >
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-3">
                                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                                  {item.name.charAt(0).toUpperCase()}
                                </div>
                                <span className="font-semibold text-slate-800 dark:text-slate-200">
                                  {item.name}
                                </span>
                              </div>
                            </td>

                            <td className="px-5 py-4 text-slate-600 dark:text-slate-400">
                              {item.email}
                            </td>

                            <td className="px-5 py-4">
                              <RoleBadge role={item.role} />
                            </td>

                            <td className="px-5 py-4">
                              <span
                                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                                  item.plan === "pro"
                                    ? "bg-violet-50 text-violet-700 dark:bg-violet-950 dark:text-violet-300"
                                    : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                                }`}
                              >
                                {item.plan === "pro" && (
                                  <Crown className="size-3" />
                                )}
                                {item.plan.toUpperCase()}
                              </span>
                            </td>

                            <td className="px-5 py-4 text-right">
                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                disabled={isCurrentAdmin}
                                onClick={() => openRoleEditor(item)}
                                className="gap-2"
                                title={
                                  isCurrentAdmin
                                    ? "You cannot change your own role"
                                    : "Edit user role"
                                }
                              >
                                <Pencil className="size-3.5" />
                                {isCurrentAdmin ? "You" : "Edit Role"}
                              </Button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </>
            ) : null}
          </CardContent>
        </Card>
      </div>

      {editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-role-title"
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h2
                  id="edit-role-title"
                  className="text-xl font-bold text-slate-900 dark:text-white"
                >
                  Edit User Role
                </h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Change the account role for this user.
                </p>
              </div>

              <Button
                type="button"
                variant="outline"
                size="icon"
                disabled={isUpdatingRole}
                onClick={closeRoleEditor}
                aria-label="Close dialog"
              >
                <X className="size-4" />
              </Button>
            </div>

            <div className="mb-5 rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
              <p className="font-semibold text-slate-900 dark:text-white">
                {editingUser.name}
              </p>
              <p className="mt-1 break-all text-sm text-slate-500 dark:text-slate-400">
                {editingUser.email}
              </p>
              <div className="mt-3">
                <RoleBadge role={editingUser.role} />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="user-role"
                className="text-sm font-semibold text-slate-700 dark:text-slate-300"
              >
                Select New Role
              </label>

              <select
                id="user-role"
                value={selectedRole}
                onChange={(event) =>
                  setSelectedRole(event.target.value as AdminUserRole)
                }
                disabled={isUpdatingRole}
                className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:ring-blue-950"
              >
                <option value="student">Student</option>
                <option value="tutor">Tutor</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            {roleError && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300"
              >
                <AlertCircle className="mt-0.5 size-4 shrink-0" />
                {roleError}
              </div>
            )}

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline"
                disabled={isUpdatingRole}
                onClick={closeRoleEditor}
              >
                Cancel
              </Button>

              <Button
                type="button"
                disabled={
                  isUpdatingRole || selectedRole === editingUser.role
                }
                onClick={() => void handleUpdateRole()}
                className="gap-2"
              >
                {isUpdatingRole ? (
                  <>
                    <LoaderCircle className="size-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Save Changes"
                )}
              </Button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function SummaryCard({
  title,
  count,
  icon: Icon,
}: {
  title: string;
  count: number;
  icon: typeof Users;
}) {
  return (
    <Card className="rounded-2xl border-slate-200 shadow-sm transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-950/5 dark:border-slate-800 dark:bg-slate-900">
      <CardContent className="flex items-center justify-between p-5">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {title}
          </p>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
            {count}
          </p>
        </div>
        <span className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
          <Icon className="size-5" />
        </span>
      </CardContent>
    </Card>
  );
}

function RoleBadge({ role }: { role: AdminUser["role"] }) {
  const styles = {
    student: "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
    tutor: "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300",
    admin: "bg-violet-50 text-violet-700 dark:bg-violet-950 dark:text-violet-300",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${styles[role]}`}
    >
      {role}
    </span>
  );
}
