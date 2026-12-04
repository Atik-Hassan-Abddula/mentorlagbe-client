
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ImagePlus,
  LoaderCircle,
  MapPin,
  PlusCircle,
  Send,
  Wallet,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { getDashboardPathForRole, useAuth } from "@/features/auth";
import { apiRequest } from "@/services/api";

type TuitionForm = {
  title: string;
  subject: string;
  classLevel: string;
  mode: "Online" | "Offline";
  location: string;
  monthlyFee: string;
  daysPerWeek: string;
  bannerImage: string;
  description: string;
};

const initialTuitionForm: TuitionForm = {
  title: "",
  subject: "",
  classLevel: "",
  mode: "Online",
  location: "",
  monthlyFee: "",
  daysPerWeek: "3",
  bannerImage: "",
  description: "",
};

type CreateTuitionResponse = {
  success: boolean;
  message: string;
  data: {
    _id: string;
    title: string;
    approvalStatus: "pending" | "approved" | "rejected";
  };
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:ring-blue-950";

function FormField({
  label,
  required,
  description,
  children,
}: {
  label: string;
  required?: boolean;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      {children}

      {description && (
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {description}
        </p>
      )}
    </div>
  );
}

export function PostTuition() {
  const router = useRouter();

  const {
    user,
    role,
    token,
    isAuthenticated,
    isLoading,
  } = useAuth();

  const [tuitionForm, setTuitionForm] =
    useState<TuitionForm>(initialTuitionForm);

  const [isCreatingTuition, setIsCreatingTuition] = useState(false);
  const [tuitionError, setTuitionError] = useState<string | null>(null);
  const [tuitionSuccess, setTuitionSuccess] = useState<string | null>(null);

  // Protect this page from unauthenticated users and other roles.
  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }

    if (role === "tutor") return;

    if (role === "student" || role === "admin") {
      router.replace(getDashboardPathForRole(role));
      return;
    }

    router.replace("/");
  }, [isAuthenticated, isLoading, role, router]);

  // Update form fields.
  const handleTuitionChange = (
    field: keyof TuitionForm,
    value: string,
  ) => {
    setTuitionForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setTuitionError(null);
    setTuitionSuccess(null);
  };

  // Submit a new tuition listing.
  const handleCreateTuition = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!token) {
      setTuitionError(
        "Authentication token is missing. Please sign in again.",
      );
      return;
    }

    const monthlyFee = Number(tuitionForm.monthlyFee);
    const daysPerWeek = Number(tuitionForm.daysPerWeek);

    if (!Number.isFinite(monthlyFee) || monthlyFee <= 0) {
      setTuitionError("Please enter a valid monthly fee.");
      return;
    }

    if (
      !Number.isInteger(daysPerWeek) ||
      daysPerWeek < 1 ||
      daysPerWeek > 7
    ) {
      setTuitionError("Days per week must be between 1 and 7.");
      return;
    }

    const input = {
      title: tuitionForm.title.trim(),
      subject: tuitionForm.subject.trim(),
      classLevel: tuitionForm.classLevel.trim(),
      mode: tuitionForm.mode,
      location: tuitionForm.location.trim(),
      monthlyFee,
      daysPerWeek,
      ...(tuitionForm.bannerImage.trim()
        ? { bannerImage: tuitionForm.bannerImage.trim() }
        : {}),
      description: tuitionForm.description.trim(),
    };

    setIsCreatingTuition(true);
    setTuitionError(null);
    setTuitionSuccess(null);

    try {
      const response = await apiRequest<CreateTuitionResponse>(
        "/api/tuitions",
        {
          method: "POST",
          body: input,
          token,
        },
      );

      setTuitionSuccess(
        response.message ||
          "Tuition created successfully. Waiting for admin approval.",
      );

      setTuitionForm(initialTuitionForm);
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : "Could not create tuition. Please try again.";

      if (errorMessage.includes("FREE_PLAN_LIMIT")) {
        router.push("/pricing");
        return;
      }

      setTuitionError(errorMessage);
    } finally {
      setIsCreatingTuition(false);
    }
  };

  if (isLoading || !isAuthenticated || !user || role !== "tutor") {
    return (
      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <div
          className="flex flex-col items-center gap-3 text-center text-sm font-medium text-slate-600 dark:text-slate-400"
          role="status"
          aria-live="polite"
        >
          <LoaderCircle className="size-7 animate-spin text-blue-600" />
          <p>Preparing your tuition form...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-slate-50 px-4 py-8 dark:bg-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-7">

        {/* Page Header */}
        <section>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-600">
            <PlusCircle className="size-4" />
            Tutor Workspace
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Post a New Tuition
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
            Hello, {user.name}! Share your tuition requirements and connect
            with the right students.
          </p>
        </section>

        {/* Information Banner */}
        <div className="flex items-start gap-3 rounded-2xl border border-blue-200 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950/30">
          <AlertCircle className="mt-0.5 size-5 shrink-0 text-blue-600 dark:text-blue-400" />
          <div>
            <p className="font-semibold text-blue-800 dark:text-blue-300">
              Admin Approval Required
            </p>
            <p className="mt-1 text-sm leading-6 text-blue-700 dark:text-blue-400">
              Your tuition post will be reviewed by an admin before it becomes
              visible on the public Browse Tuitions page.
            </p>
          </div>
        </div>

        {/* Tuition Form */}
        <Card className="overflow-hidden rounded-2xl border-slate-200 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <CardHeader className="border-b border-slate-100 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6">
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                <BookOpen className="size-6" />
              </span>

              <div>
                <CardTitle className="text-xl text-slate-900 dark:text-white">
                  Tuition Information
                </CardTitle>
                <CardDescription className="mt-1">
                  Complete the form with accurate tuition details.
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-5 sm:p-6">
            <form onSubmit={handleCreateTuition} className="space-y-6">

              {/* Basic Information */}
              <section className="space-y-4">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Basic Information
                </h2>

                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField label="Tuition Title" required>
                    <input
                      required
                      minLength={3}
                      value={tuitionForm.title}
                      onChange={(event) =>
                        handleTuitionChange("title", event.target.value)
                      }
                      placeholder="e.g. Math Tutor Needed for Class 9"
                      className={inputClass}
                    />
                  </FormField>

                  <FormField label="Subject" required>
                    <input
                      required
                      minLength={2}
                      value={tuitionForm.subject}
                      onChange={(event) =>
                        handleTuitionChange("subject", event.target.value)
                      }
                      placeholder="e.g. Mathematics"
                      className={inputClass}
                    />
                  </FormField>

                  <FormField label="Class Level" required>
                    <input
                      required
                      value={tuitionForm.classLevel}
                      onChange={(event) =>
                        handleTuitionChange("classLevel", event.target.value)
                      }
                      placeholder="e.g. Class 9"
                      className={inputClass}
                    />
                  </FormField>

                  <FormField label="Tuition Mode" required>
                    <select
                      required
                      value={tuitionForm.mode}
                      onChange={(event) =>
                        handleTuitionChange("mode", event.target.value)
                      }
                      className={inputClass}
                    >
                      <option value="Online">Online</option>
                      <option value="Offline">Offline</option>
                    </select>
                  </FormField>
                </div>
              </section>

              <div className="border-t border-slate-100 dark:border-slate-800" />

              {/* Location and Schedule */}
              <section className="space-y-4">
                <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <MapPin className="size-4" />
                  Location & Schedule
                </h2>

                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField label="Location" required>
                    <input
                      required
                      minLength={2}
                      value={tuitionForm.location}
                      onChange={(event) =>
                        handleTuitionChange("location", event.target.value)
                      }
                      placeholder="e.g. Gazipur, Bangladesh"
                      className={inputClass}
                    />
                  </FormField>

                  <FormField label="Days Per Week" required>
                    <select
                      required
                      value={tuitionForm.daysPerWeek}
                      onChange={(event) =>
                        handleTuitionChange("daysPerWeek", event.target.value)
                      }
                      className={inputClass}
                    >
                      {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                        <option key={day} value={day}>
                          {day} {day === 1 ? "day" : "days"}
                        </option>
                      ))}
                    </select>
                  </FormField>
                </div>
              </section>

              <div className="border-t border-slate-100 dark:border-slate-800" />

              {/* Fee and Image */}
              <section className="space-y-4">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Fee & Image
                </h2>

                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField label="Monthly Fee (৳)" required>
                    <div className="relative">
                      <Wallet className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                      <input
                        required
                        type="number"
                        min="1"
                        step="1"
                        value={tuitionForm.monthlyFee}
                        onChange={(event) =>
                          handleTuitionChange("monthlyFee", event.target.value)
                        }
                        placeholder="e.g. 5000"
                        className={`${inputClass} pl-10`}
                      />
                    </div>
                  </FormField>

                  <FormField
                    label="Banner Image URL"
                    description="Optional. Provide a valid public image URL."
                  >
                    <div className="relative">
                      <ImagePlus className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                      <input
                        type="url"
                        value={tuitionForm.bannerImage}
                        onChange={(event) =>
                          handleTuitionChange("bannerImage", event.target.value)
                        }
                        placeholder="https://example.com/image.jpg"
                        className={`${inputClass} pl-10`}
                      />
                    </div>
                  </FormField>
                </div>
              </section>

              <div className="border-t border-slate-100 dark:border-slate-800" />

              {/* Description */}
              <section className="space-y-4">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Additional Details
                </h2>

                <FormField label="Description" required>
                  <textarea
                    required
                    minLength={10}
                    rows={6}
                    value={tuitionForm.description}
                    onChange={(event) =>
                      handleTuitionChange("description", event.target.value)
                    }
                    placeholder="Describe the tuition requirements, subjects, schedule and other important details..."
                    className={`${inputClass} resize-y`}
                  />
                </FormField>
              </section>

              {/* Error Message */}
              {tuitionError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300"
                >
                  <AlertCircle className="mt-0.5 size-4 shrink-0" />
                  {tuitionError}
                </div>
              )}

              {/* Success Message */}
              {tuitionSuccess && (
                <div
                  role="status"
                  className="rounded-xl border border-green-200 bg-green-50 px-4 py-4 text-sm text-green-700 dark:border-green-900 dark:bg-green-950/30 dark:text-green-300"
                >
                  <div className="flex items-center gap-2 font-bold">
                    <CheckCircle2 className="size-5 shrink-0" />
                    Tuition submitted successfully!
                  </div>

                  <p className="mt-2">{tuitionSuccess}</p>

                  <p className="mt-1">
                    Your post is waiting for admin approval.
                  </p>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => router.push("/dashboard/tutor/my-tuitions")}
                    className="mt-4 gap-2"
                  >
                    <BookOpen className="size-4" />
                    View My Tuitions
                  </Button>
                </div>
              )}

              {/* Submit */}
              <div className="flex flex-col justify-between gap-4 border-t border-slate-100 pt-5 dark:border-slate-800 sm:flex-row sm:items-center">
                <p className="max-w-md text-xs leading-5 text-slate-500 dark:text-slate-400">
                  Please review your information before submitting. Your
                  listing will be pending until an admin approves it.
                </p>

                <Button
                  type="submit"
                  disabled={isCreatingTuition}
                  className="gap-2 bg-blue-600 text-white hover:bg-blue-700"
                >
                  {isCreatingTuition ? (
                    <LoaderCircle className="size-4 animate-spin" />
                  ) : (
                    <Send className="size-4" />
                  )}

                  {isCreatingTuition ? "Submitting..." : "Submit Tuition"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
