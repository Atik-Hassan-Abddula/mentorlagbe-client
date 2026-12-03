
export type PaymentStatus = "pending" | "paid" | "failed";

export interface PaymentUser {
  name: string;
  email: string;
}

export interface Payment {
  id: string;
  userId: string;
  user: PaymentUser | null;
  tuitionId: string | null;
  provider: "stripe";
  amount: number;
  currency: string;
  status: PaymentStatus;
  createdAt: string;
  updatedAt: string;
}

export interface PaymentsResponse {
  success: boolean;
  results: number;
  data: Payment[];
}
 