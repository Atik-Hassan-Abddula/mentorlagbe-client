
import type { Metadata } from "next";
import { PostTuition } from "@/features/dashboard/tutor/post-tuition";

export const metadata: Metadata = {
  title: "Post a Tuition | MentorLagbe",
  description: "Create and submit a new tuition listing.",
};

export default function PostTuitionPage() {
  return <PostTuition />;
}
