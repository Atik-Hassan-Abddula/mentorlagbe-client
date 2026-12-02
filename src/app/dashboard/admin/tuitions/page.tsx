
import type { Metadata } from "next";
import { AdminDashboard } from "@/features/dashboard/admin-dashboard";

export const metadata: Metadata = {
  title: "Tuition Approval | MentorLagbe",
  description: "Review, approve, and reject tutor tuition submissions.",
};

export default function AdminTuitionsPage() {
  return <AdminDashboard />;
}
