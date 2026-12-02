
"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Edit3,
  LoaderCircle,
  MapPin,
  RefreshCw,
  Save,
  XCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { useAuth, getDashboardPathForRole } from "@/features/auth";
import {
  getMyTuitions,
  updateTuition,
  updateTuitionActiveStatus,
} from "@/features/tuitions/api";

import type { Tuition, TuitionMode } from "@/features/tuitions/types";

type EditForm = {
  title: string;
  subject: string;
  classLevel: string;
  mode: TuitionMode;
  location: string;
  monthlyFee: string;
  daysPerWeek: string;
  bannerImage: string;
  description: string;
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:ring-blue-950";

function getApprovalStyle(status: Tuition["approvalStatus"]) {
  switch (status) {
    case "approved":
      return "bg-green-50 text-green-700 ring-green-200 dark:bg-green-950/40 dark:text-green-400 dark:ring-green-900";
    case "rejected":
      return "bg-red-50 text-red-700 ring-red-200 dark:bg-red-950/40 dark:text-red-400 dark:ring-red-900";
    default:
      return "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:ring-amber-900";
  }
}

function formatDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return date.toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function createEditForm(tuition: Tuition): EditForm {
  return {
    title: tuition.title,
    subject: tuition.subject,
    classLevel: tuition.classLevel,
    mode: tuition.mode,
    location: tuition.location,
    monthlyFee: String(tuition.monthlyFee),
    daysPerWeek: String(tuition.daysPerWeek),
    bannerImage: tuition.bannerImage ?? "",
    description: tuition.description,
  };
}

export function MyTuitions() {
  const router = useRouter();

  const {
    user,
    role,
    token,
    isAuthenticated,
    isLoading,
  } = useAuth();

  const [tuitions, setTuitions] = useState<Tuition[]>([]);
  const [isFetching, setIsFetching] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [processingId, setProcessingId] = useState<string | null>(null);

  const [editingTuition, setEditingTuition] = useState<Tuition | null>(null);
  const [editForm, setEditForm] = useState<EditForm | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Protect the Tutor page.
  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }

    if (role !== "tutor") {
      if (role === "student" || role === "admin") {
        router.replace(getDashboardPathForRole(role));
      } else {
        router.replace("/");
      }
    }
  }, [isLoading, isAuthenticated, role, router]);

  // Load the logged-in tutor's tuition posts.
  const loadTuitions = useCallback(async () => {
    if (!token) return;

    setIsFetching(true);
    setError(null);

    try {
      const response = await getMyTuitions(token);
      setTuitions(response.data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not load your tuition posts. Please try again.",
      );
    } finally {
      setIsFetching(false);
    }
  }, [token]);

  useEffect(() => {
    if (!isLoading && isAuthenticated && role === "tutor" && token) {
      void loadTuitions();
    }
  }, [isLoading, isAuthenticated, role, token, loadTuitions]);

  // Update edit form fields.
  function handleEditChange(field: keyof EditForm, value: string) {
    setEditForm((previous) =>
      previous ? { ...previous, [field]: value } : previous,
    );
    setActionError(null);
    setSuccess(null);
  }

  // Open the edit form.
  function openEditForm(tuition: Tuition) {
    setEditingTuition(tuition);
    setEditForm(createEditForm(tuition));
    setActionError(null);
    setSuccess(null);
  }

  // Close the edit form.
  function closeEditForm() {
    if (isSaving) return;
    setEditingTuition(null);
    setEditForm(null);
    setActionError(null);
  }

  // Save tuition changes.
  async function handleEditSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!token || !editingTuition || !editForm) return;

    const monthlyFee = Number(editForm.monthlyFee);
    const daysPerWeek = Number(editForm.daysPerWeek);

    if (!Number.isFinite(monthlyFee) || monthlyFee <= 0) {
      setActionError("Please enter a valid monthly fee.");
      return;
    }

    if (
      !Number.isInteger(daysPerWeek) ||
      daysPerWeek < 1 ||
      daysPerWeek > 7
    ) {
      setActionError("Days per week must be between 1 and 7.");
      return;
    }

    setIsSaving(true);
    setActionError(null);
    setSuccess(null);

    try {
      const response = await updateTuition(
        editingTuition._id,
        {
          title: editForm.title.trim(),
          subject: editForm.subject.trim(),
          classLevel: editForm.classLevel.trim(),
          mode: editForm.mode,
          location: editForm.location.trim(),
          monthlyFee,
          daysPerWeek,
          bannerImage: editForm.bannerImage.trim() || undefined,
          description: editForm.description.trim(),
        },
        token,
      );

      setTuitions((previous) =>
        previous.map((tuition) =>
          tuition._id === editingTuition._id ? response.data : tuition,
        ),
      );

      setEditingTuition(null);
      setEditForm(null);
      setSuccess(
        "Tuition updated successfully. It is now waiting for admin approval.",
      );
    } catch (err) {
      setActionError(
        err instanceof Error
          ? err.message
          : "Could not update tuition. Please try again.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  // Activate or deactivate a tuition post.
  async function handleActiveStatus(tuition: Tuition) {
    if (!token) return;

    setProcessingId(tuition._id);
    setActionError(null);
    setSuccess(null);

    try {
      const response = await updateTuitionActiveStatus(
        tuition._id,
        !tuition.isActive,
        token,
      );

      setTuitions((previous) =>
        previous.map((item) =>
          item._id === tuition._id ? response.data : item,
        ),
      );

      setSuccess(
        response.message ||
          `Tuition ${response.data.isActive ? "activated" : "deactivated"} successfully.`,
      );
    } catch (err) {
      setActionError(
        err instanceof Error
          ? err.message
          : "Could not update tuition status.",
      );
    } finally {
      setProcessingId(null);
    }
  }

  if (isLoading || !isAuthenticated || !user || role !== "tutor") {
    return (
      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <div
          className="flex flex-col items-center gap-3 text-center text-sm font-medium text-slate-600"
          role="status"
          aria-live="polite"
        >
          <LoaderCircle className="size-6 animate-spin text-blue-600" />
          <p>Checking your session...</p>
        </div>
      </main>
    );
  }

  const pendingCount = tuitions.filter(
    (tuition) => tuition.approvalStatus === "pending",
  ).length;

  const approvedCount = tuitions.filter(
    (tuition) => tuition.approvalStatus === "approved",
  ).length;

  const rejectedCount = tuitions.filter(
    (tuition) => tuition.approvalStatus === "rejected",
  ).length;

  return (
    <main className="flex-1 bg-slate-50 px-4 py-8 dark:bg-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <section className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-3 flex items-center gap-2 text-blue-600">
              <BookOpen className="size-5" />
              <span className="text-sm font-semibold">Tutor Dashboard</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              My Tuitions
            </h1>

            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Manage your tuition posts, update details and control visibility.
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            disabled={isFetching}
            onClick={() => void loadTuitions()}
            className="gap-2"
          >
            <RefreshCw
              className={`size-4 ${isFetching ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
        </section>

        {/* Summary */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SummaryCard title="Total Posts" count={tuitions.length} />
          <SummaryCard title="Pending" count={pendingCount} />
          <SummaryCard title="Approved" count={approvedCount} />
          <SummaryCard title="Rejected" count={rejectedCount} />
        </section>

        {actionError && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-400"
          >
            {actionError}
          </div>
        )}

        {success && (
          <div
            role="status"
            className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 dark:border-green-900 dark:bg-green-950/30 dark:text-green-400"
          >
            <span className="flex items-center gap-2">
              <CheckCircle2 className="size-4 shrink-0" />
              {success}
            </span>
          </div>
        )}

        {/* Edit Form */}
        {editingTuition && editForm && (
          <Card className="overflow-hidden rounded-2xl border-blue-200 shadow-sm dark:border-blue-900 dark:bg-slate-900">
            <CardHeader className="border-b border-slate-100 dark:border-slate-800">
              <CardTitle className="text-xl">Edit Tuition</CardTitle>
              <CardDescription>
                Changes to an approved post will require admin approval again.
              </CardDescription>
            </CardHeader>

            <CardContent className="p-5 sm:p-6">
              <form onSubmit={handleEditSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField label="Tuition Title">
                    <input
                      required
                      minLength={3}
                      value={editForm.title}
                      onChange={(event) =>
                        handleEditChange("title", event.target.value)
                      }
                      className={inputClass}
                    />
                  </FormField>

                  <FormField label="Subject">
                    <input
                      required
                      minLength={2}
                      value={editForm.subject}
                      onChange={(event) =>
                        handleEditChange("subject", event.target.value)
                      }
                      className={inputClass}
                    />
                  </FormField>

                  <FormField label="Class Level">
                    <input
                      required
                      value={editForm.classLevel}
                      onChange={(event) =>
                        handleEditChange("classLevel", event.target.value)
                      }
                      className={inputClass}
                    />
                  </FormField>

                  <FormField label="Tuition Mode">
                    <select
                      value={editForm.mode}
                      onChange={(event) =>
                        handleEditChange("mode", event.target.value)
                      }
                      className={inputClass}
                    >
                      <option value="Online">Online</option>
                      <option value="Offline">Offline</option>
                    </select>
                  </FormField>

                  <FormField label="Location">
                    <input
                      required
                      value={editForm.location}
                      onChange={(event) =>
                        handleEditChange("location", event.target.value)
                      }
                      className={inputClass}
                    />
                  </FormField>

                  <FormField label="Monthly Fee (৳)">
                    <input
                      required
                      type="number"
                      min="1"
                      step="1"
                      value={editForm.monthlyFee}
                      onChange={(event) =>
                        handleEditChange("monthlyFee", event.target.value)
                      }
                      className={inputClass}
                    />
                  </FormField>

                  <FormField label="Days Per Week">
                    <select
                      value={editForm.daysPerWeek}
                      onChange={(event) =>
                        handleEditChange("daysPerWeek", event.target.value)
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

                  <FormField label="Banner Image URL (Optional)">
                    <input
                      type="url"
                      value={editForm.bannerImage}
                      onChange={(event) =>
                        handleEditChange("bannerImage", event.target.value)
                      }
                      placeholder="https://example.com/image.jpg"
                      className={inputClass}
                    />
                  </FormField>
                </div>

                <FormField label="Description">
                  <textarea
                    required
                    minLength={10}
                    rows={5}
                    value={editForm.description}
                    onChange={(event) =>
                      handleEditChange("description", event.target.value)
                    }
                    className={`${inputClass} resize-y`}
                  />
                </FormField>

                <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 dark:border-slate-800 sm:flex-row sm:justify-end">
                  <Button
                    type="button"
                    variant="outline"
                    disabled={isSaving}
                    onClick={closeEditForm}
                  >
                    Cancel
                  </Button>

                  <Button
                    type="submit"
                    disabled={isSaving}
                    className="gap-2 bg-blue-600 text-white hover:bg-blue-700"
                  >
                    {isSaving ? (
                      <LoaderCircle className="size-4 animate-spin" />
                    ) : (
                      <Save className="size-4" />
                    )}
                    {isSaving ? "Saving..." : "Save Changes"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Tuition List */}
        <section className="space-y-5">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Your Tuition Posts
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              View and manage all tuition posts created by you.
            </p>
          </div>

          {isFetching ? (
            <div className="flex min-h-48 items-center justify-center gap-3 text-sm text-slate-500">
              <LoaderCircle className="size-5 animate-spin text-blue-600" />
              Loading your tuition posts...
            </div>
          ) : error ? (
            <Card className="rounded-2xl border-red-200 dark:border-red-900 dark:bg-slate-900">
              <CardContent className="space-y-4 py-8 text-center">
                <p className="text-sm text-red-600 dark:text-red-400">
                  {error}
                </p>
                <Button onClick={() => void loadTuitions()}>Try Again</Button>
              </CardContent>
            </Card>
          ) : tuitions.length === 0 ? (
            <Card className="rounded-2xl border-dashed shadow-none dark:border-slate-800 dark:bg-slate-900">
              <CardContent className="flex flex-col items-center py-14 text-center">
                <span className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                  <BookOpen className="size-7" />
                </span>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  No Tuition Posts Yet
                </h3>
                <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">
                  You have not created any tuition posts yet. Create your first
                  tuition post from your Tutor Dashboard.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-5 lg:grid-cols-2">
              {tuitions.map((tuition) => (
                <Card
                  key={tuition._id}
                  className="overflow-hidden rounded-2xl border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  {tuition.bannerImage && (
                    <div className="h-40 overflow-hidden bg-slate-100 dark:bg-slate-800">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={tuition.bannerImage}
                        alt={tuition.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}

                  <CardHeader className="gap-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <CardTitle className="text-lg leading-7 text-slate-900 dark:text-white">
                          {tuition.title}
                        </CardTitle>
                        <CardDescription className="mt-1">
                          {tuition.subject} · {tuition.classLevel}
                        </CardDescription>
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ${getApprovalStyle(tuition.approvalStatus)}`}
                      >
                        {tuition.approvalStatus}
                      </span>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <InfoItem
                        label="Monthly Fee"
                        value={`৳${tuition.monthlyFee.toLocaleString("en-BD")}`}
                      />
                      <InfoItem
                        label="Days Per Week"
                        value={`${tuition.daysPerWeek} days`}
                      />
                      <InfoItem label="Mode" value={tuition.mode} />
                      <InfoItem
                        label="Created"
                        value={formatDate(tuition.createdAt)}
                      />
                    </div>

                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                      <MapPin className="size-4 shrink-0 text-slate-400" />
                      <span>{tuition.location}</span>
                    </div>

                    <p className="line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
                      {tuition.description}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        {tuition.isActive ? (
                          <>
                            <CheckCircle2 className="size-4 text-green-600" />
                            Active
                          </>
                        ) : (
                          <>
                            <XCircle className="size-4 text-slate-400" />
                            Inactive
                          </>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          disabled={processingId !== null || isSaving}
                          onClick={() => openEditForm(tuition)}
                          className="gap-1.5"
                        >
                          <Edit3 className="size-4" />
                          Edit
                        </Button>

                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          disabled={processingId !== null || isSaving}
                          onClick={() => void handleActiveStatus(tuition)}
                          className={
                            tuition.isActive
                              ? "border-amber-200 text-amber-700 hover:bg-amber-50 dark:border-amber-900 dark:text-amber-400"
                              : "border-green-200 text-green-700 hover:bg-green-50 dark:border-green-900 dark:text-green-400"
                          }
                        >
                          {processingId === tuition._id ? (
                            <LoaderCircle className="size-4 animate-spin" />
                          ) : tuition.isActive ? (
                            "Deactivate"
                          ) : (
                            "Activate"
                          )}
                        </Button>
                      </div>
                    </div>

                    {tuition.approvalStatus === "rejected" && (
                      <div className="rounded-xl border border-red-100 bg-red-50 px-3 py-2 text-xs leading-5 text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-400">
                        This tuition post was rejected. You can edit it and
                        submit the changes for admin review.
                      </div>
                    )}

                    {tuition.approvalStatus === "pending" && (
                      <div className="flex items-start gap-2 rounded-xl border border-amber-100 bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-700 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-400">
                        <Clock3 className="mt-0.5 size-4 shrink-0" />
                        Waiting for admin approval.
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function SummaryCard({ title, count }: { title: string; count: number }) {
  return (
    <Card className="rounded-2xl border-slate-200 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <CardContent className="flex items-center justify-between gap-3 p-5">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
            {count}
          </p>
        </div>
        <span className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
          <BookOpen className="size-5" />
        </span>
      </CardContent>
    </Card>
  );
}

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </label>
      {children}
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
      <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
        {value}
      </p>
    </div>
  );
}
