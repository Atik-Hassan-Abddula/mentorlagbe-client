
import { apiRequest } from "@/services/api";
import type { PaymentsResponse } from "./types";

export function getAllPayments(token: string) {
  return apiRequest<PaymentsResponse>("/api/payments", {
    method: "GET",
    token,
    cache: "no-store",
  });
}
