import type { Metadata } from "next";
import { DashboardPlaceholder } from "@/features/dashboard/dashboard-placeholder";

export const metadata: Metadata = {
  title: "Student Dashboard | MentorLagbe",
  description: "Your MentorLagbe student dashboard.",
};

export default function StudentDashboardPage() {
  return <DashboardPlaceholder role="student" />;
}
