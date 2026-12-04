
export type ApplicationStatus = "pending" | "accepted" | "rejected";

export interface ApplicationReview {
  rating: number;
  feedback: string;
  submittedAt: string;
}

export interface TuitionApplication {
  _id: string;
  tuitionId: string;
  tuitionTitle: string;
  subject: string;
  monthlyFee: number;

  tutorId: string;
  tutorEmail: string;

  studentId: string;
  studentName: string;
  studentEmail: string;
  studentPhone: string;

  preferredSchedule: string;
  studentNote?: string;

  status: ApplicationStatus;
  review?: ApplicationReview;

  appliedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApplicationListResponse {
  success: boolean;
  results: number;
  data: TuitionApplication[];
}

export interface ApplicationResponse {
  success: boolean;
  message: string;
  data: TuitionApplication;
}

export interface CreateApplicationInput {
  tuitionId: string;
  studentPhone: string;
  preferredSchedule: string;
  studentNote?: string;
}

export interface UpdateApplicationStatusInput {
  status: "accepted" | "rejected";
}

export interface SubmitReviewInput {
  rating: number;
  feedback: string;
}

export interface TuitionReviewsResponse {
  success: boolean;
  data: {
    averageRating: number;
    totalReviews: number;
    reviews: {
      studentName: string;
      rating: number;
      feedback: string;
      submittedAt: string;
    }[];
  };
}
