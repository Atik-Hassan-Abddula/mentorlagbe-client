import type { Metadata } from "next";
import { MyTuitions } from "@/features/dashboard/tutor/my-tuitions";

export const metadata: Metadata = {
  title: "My Tuitions | MentorLagbe",
  description: "View and manage your tuition posts.",
};

export default function MyTuitionsPage() {
  return <MyTuitions />;
}