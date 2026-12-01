import type { Metadata } from "next";
import { DashboardPlaceholder } from "@/features/dashboard/dashboard-placeholder";

export const metadata: Metadata = {
  title: "Tutor Dashboard | MentorLagbe",
  description: "Your MentorLagbe tutor dashboard.",
};

export default function TutorDashboardPage() {
  return <DashboardPlaceholder role="tutor" />;
}
