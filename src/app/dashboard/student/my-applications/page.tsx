
import type { Metadata } from "next";
import { MyApplications } from "@/features/dashboard/student/my-applications";

export const metadata: Metadata = {
  title: "My Applications | MentorLagbe",
  description: "Track your tuition application status on MentorLagbe.",
};

export default function MyApplicationsPage() {
  return <MyApplications />;
}
