
import type { Metadata } from "next";
import { StudentDashboard } from "@/features/dashboard/student/student-dashboard";

export const metadata: Metadata = {
  title: "Student Dashboard | MentorLagbe",
  description: "Manage your tuition applications and student membership.",
};

export default function StudentDashboardPage() {
  return <StudentDashboard />;
}
