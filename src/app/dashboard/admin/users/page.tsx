
import type { Metadata } from "next";
import { AdminUsers } from "@/features/dashboard/admin/admin-users";

export const metadata: Metadata = {
  title: "User Management | MentorLagbe",
  description: "Manage and monitor registered MentorLagbe users.",
};

export default function AdminUsersPage() {
  return <AdminUsers />;
}
