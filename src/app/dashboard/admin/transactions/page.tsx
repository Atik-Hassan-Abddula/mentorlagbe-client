
import type { Metadata } from "next";
import { AdminTransactions } from "@/features/dashboard/admin/admin-transactions";

export const metadata: Metadata = {
  title: "Transactions | MentorLagbe",
  description: "Monitor and review MentorLagbe payment transactions.",
};

export default function AdminTransactionsPage() {
  return <AdminTransactions />;
}
