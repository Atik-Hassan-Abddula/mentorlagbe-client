
import type { Metadata } from "next";
import { TutorApplicants } from "@/features/dashboard/tutor/applicants";

export const metadata: Metadata = {
  title: "Applicants | MentorLagbe",
  description: "Review and manage your student tuition applications.",
};

export default function TutorApplicantsPage() {
  return <TutorApplicants />;
}
