export type TuitionApprovalStatus = "pending" | "approved" | "rejected";

export type TuitionMode = "Online" | "Offline";

export interface Tuition {
  _id: string;
  tutorId: string;
  title: string;
  subject: string;
  classLevel: string;
  mode: TuitionMode;
  location: string;
  monthlyFee: number;
  daysPerWeek: number;
  bannerImage?: string;
  description: string;
  tutorName: string;
  tutorEmail: string;
  approvalStatus: TuitionApprovalStatus;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PendingTuitionsResponse {
  success: boolean;
  results: number;
  data: Tuition[];
}

export interface TuitionApprovalResponse {
  success: boolean;
  message: string;
  data: Tuition;
}

export interface TuitionApprovalInput {
  status: "approved" | "rejected";
}
