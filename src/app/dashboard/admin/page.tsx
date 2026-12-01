import type { Metadata } from "next";
import { AdminDashboard } from "@/features/dashboard/admin-dashboard";

export const metadata: Metadata = {
  title: "Admin Dashboard | MentorLagbe",
  description: "Manage tuition approvals on MentorLagbe.",
};

export default function AdminDashboardPage() {
  return <AdminDashboard />;
}
