
import type { Metadata } from "next";
import { ProfilePage } from "@/features/profile/profile-page";

export const metadata: Metadata = {
  title: "My Profile | MentorLagbe",
  description: "View and update your MentorLagbe profile information.",
};

export default function DashboardProfilePage() {
  return <ProfilePage />;
}
