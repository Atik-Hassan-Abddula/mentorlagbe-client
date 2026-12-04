
"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  UserRound,
  Mail,
  Phone,
  Camera,
  Crown,
  ShieldCheck,
  FileText,
  Loader2,
  Save,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Upload,
  ImagePlus,
  X,
} from "lucide-react";

import { useAuth } from "@/features/auth/use-auth";
import {
  getMyProfile,
  updateMyProfile,
  type ProfileData,
} from "./api";

type CloudinaryUploadResponse = {
  secure_url?: string;
  error?: {
    message?: string;
  };
};

export function ProfilePage() {
  const { user, token, isAuthenticated, isLoading, syncSession } = useAuth();

  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [phone, setPhone] = useState("");
  const [bio, setBio] = useState("");

  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Load profile
  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated || !token) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function loadProfile() {
      try {
        setLoading(true);
        setError("");

        const data = await getMyProfile(token!);

        if (cancelled) return;

        setProfile(data);
        setName(data.name);
        setImage(data.image ?? "");
        setPhone(data.phone ?? "");
        setBio(data.bio ?? "");
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load profile.",
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadProfile();

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, isLoading, token]);

  // Clean up temporary preview URL
  useEffect(() => {
    if (!previewUrl) return;

    return () => {
      URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  // Select profile image
  const handleImageChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setError("");
    setSuccess("");

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setError("Please select a JPG, PNG, or WebP image.");
      event.target.value = "";
      return;
    }

    const maxSize = 5 * 1024 * 1024;

    if (file.size > maxSize) {
      setError("Image size must be 5 MB or less.");
      event.target.value = "";
      return;
    }

    setSelectedImage(file);
    setPreviewUrl(URL.createObjectURL(file));

    // Allow selecting the same image again
    event.target.value = "";
  };

  // Upload image to Cloudinary
  const uploadImageToCloudinary = async (
    file: File,
  ): Promise<string> => {
    const cloudName =
      process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

    const uploadPreset =
      process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

    if (!cloudName || !uploadPreset) {
      throw new Error(
        "Cloudinary configuration is missing. Please check your .env.local file.",
      );
    }

    const formData = new FormData();

    formData.append("file", file);
    formData.append("upload_preset", uploadPreset);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      {
        method: "POST",
        body: formData,
      },
    );

    const result =
      (await response.json()) as CloudinaryUploadResponse;

    if (!response.ok) {
      throw new Error(
        result.error?.message || "Image upload failed.",
      );
    }

    if (!result.secure_url) {
      throw new Error("Cloudinary did not return an image URL.");
    }

    return result.secure_url;
  };

  // Save profile
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!token) {
      setError("Authentication required. Please sign in again.");
      return;
    }

    if (name.trim().length < 2) {
      setError("Name must contain at least 2 characters.");
      return;
    }

    if (image.trim()) {
      try {
        new URL(image.trim());
      } catch {
        setError("Please enter a valid profile image URL.");
        return;
      }
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      let finalImageUrl = image.trim();

      // Upload selected image before updating profile
      if (selectedImage) {
        setUploading(true);

        finalImageUrl =
          await uploadImageToCloudinary(selectedImage);

        setUploading(false);
      }

      const response = await updateMyProfile(
        {
          name: name.trim(),
          image: finalImageUrl || null,
          phone: phone.trim(),
          bio: bio.trim(),
        },
        token,
      );

      setProfile(response.data);
      setName(response.data.name);
      setImage(response.data.image ?? "");
      setPhone(response.data.phone ?? "");
      setBio(response.data.bio ?? "");

      setSelectedImage(null);
      setPreviewUrl("");

      await syncSession();

      setSuccess("Your profile has been updated successfully.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to update profile.",
      );
    } finally {
      setSaving(false);
      setUploading(false);
    }
  };

  // Reset changes
  const handleReset = () => {
    if (!profile) return;

    setName(profile.name);
    setImage(profile.image ?? "");
    setPhone(profile.phone ?? "");
    setBio(profile.bio ?? "");

    setSelectedImage(null);
    setPreviewUrl("");

    setError("");
    setSuccess("");
  };

  if (isLoading || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-9 w-9 animate-spin text-cyan-500" />
          <p className="text-sm text-slate-500">
            Loading your profile...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user || !token) {
    return (
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center dark:border-amber-900 dark:bg-amber-950/30">
        <AlertCircle className="mx-auto mb-3 h-8 w-8 text-amber-500" />
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
          Authentication Required
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Please sign in to view your profile.
        </p>
      </div>
    );
  }

  const currentProfile = profile ?? user;

  const displayName = name || currentProfile.name || "User";

  const initials = displayName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const displayedImage = previewUrl || image;

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 pb-10">
      {/* Page Header */}
      <div>
        <p className="text-sm font-medium text-cyan-600 dark:text-cyan-400">
          ACCOUNT SETTINGS
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          My Profile
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Manage your personal information and account details.
        </p>
      </div>

      {/* Profile Overview */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="h-28 bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-700 sm:h-36" />

        <div className="px-5 pb-6 sm:px-8">
          <div className="-mt-12 flex flex-col gap-4 sm:-mt-14 sm:flex-row sm:items-end">
            <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-cyan-100 text-2xl font-bold text-cyan-700 shadow-md dark:border-slate-900 dark:bg-cyan-950 dark:text-cyan-300 sm:h-28 sm:w-28">
              {displayedImage ? (
                <img
                  src={displayedImage}
                  alt={displayName}
                  className="h-full w-full object-cover"
                />
              ) : (
                initials
              )}
            </div>

            <div className="pb-1">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {displayName}
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {currentProfile.email}
              </p>
            </div>

            <div className="sm:ml-auto sm:pb-1">
              <span className="inline-flex items-center gap-2 rounded-full bg-cyan-50 px-3 py-1.5 text-xs font-semibold capitalize text-cyan-700 dark:bg-cyan-950/50 dark:text-cyan-300">
                <ShieldCheck className="h-4 w-4" />
                {currentProfile.role}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Account Information */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-cyan-50 p-3 dark:bg-cyan-950/50">
              <Crown className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Subscription Plan
              </p>
              <p className="mt-1 text-lg font-bold capitalize text-slate-900 dark:text-white">
                {currentProfile.plan ?? "free"}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 dark:bg-blue-950/50">
              <UserRound className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Account Role
              </p>
              <p className="mt-1 text-lg font-bold capitalize text-slate-900 dark:text-white">
                {currentProfile.role}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8"
      >
        <div className="border-b border-slate-200 pb-5 dark:border-slate-800">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Personal Information
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Update your profile details below.
          </p>
        </div>

        {/* Name */}
        <div className="space-y-2">
          <label
            htmlFor="profile-name"
            className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            <UserRound className="h-4 w-4 text-cyan-600" />
            Full Name
          </label>
          <input
            id="profile-name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter your full name"
            minLength={2}
            maxLength={100}
            required
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label
            htmlFor="profile-email"
            className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            <Mail className="h-4 w-4 text-cyan-600" />
            Email Address
          </label>
          <input
            id="profile-email"
            type="email"
            value={currentProfile.email}
            readOnly
            className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm text-slate-500 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
          />
          <p className="text-xs text-slate-400">
            Email address cannot be changed here.
          </p>
        </div>

        {/* Phone */}
        <div className="space-y-2">
          <label
            htmlFor="profile-phone"
            className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            <Phone className="h-4 w-4 text-cyan-600" />
            Phone Number
          </label>
          <input
            id="profile-phone"
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="Enter your phone number"
            maxLength={20}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </div>

        {/* Profile Image Upload */}
        <div className="space-y-3">
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
            <Camera className="h-4 w-4 text-cyan-600" />
            Profile Picture
          </label>

          <div className="flex flex-col gap-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950 sm:flex-row sm:items-center">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
              {displayedImage ? (
                <img
                  src={displayedImage}
                  alt="Profile preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <ImagePlus className="h-9 w-9 text-slate-400" />
              )}
            </div>

            <div className="flex-1 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <label
                  htmlFor="profile-image-file"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-cyan-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-700"
                >
                  <Upload className="h-4 w-4" />
                  Choose Image
                </label>

                {previewUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedImage(null);
                      setPreviewUrl("");
                    }}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <X className="h-4 w-4" />
                    Remove Selection
                  </button>
                )}
              </div>

              <input
                id="profile-image-file"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
                className="sr-only"
              />

              <p className="text-xs text-slate-500 dark:text-slate-400">
                JPG, PNG or WebP. Maximum file size: 5 MB.
              </p>

              {selectedImage && (
                <p className="break-all text-xs font-medium text-cyan-700 dark:text-cyan-400">
                  Selected: {selectedImage.name}
                </p>
              )}
            </div>
          </div>

          {/* Optional image URL */}
          <div className="space-y-2">
            <label
              htmlFor="profile-image"
              className="text-xs font-medium text-slate-500 dark:text-slate-400"
            >
              Or use an existing public image URL
            </label>
            <input
              id="profile-image"
              type="url"
              value={image}
              onChange={(event) => {
                setImage(event.target.value);
                setSelectedImage(null);
                setPreviewUrl("");
              }}
              placeholder="https://example.com/profile.jpg"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>
        </div>

        {/* Bio */}
        <div className="space-y-2">
          <label
            htmlFor="profile-bio"
            className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            <FileText className="h-4 w-4 text-cyan-600" />
            About Me
          </label>
          <textarea
            id="profile-bio"
            value={bio}
            onChange={(event) => setBio(event.target.value)}
            placeholder="Write something about yourself..."
            rows={5}
            maxLength={500}
            className="w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
          <p className="text-right text-xs text-slate-400">
            {bio.length}/500 characters
          </p>
        </div>

        {/* Error */}
        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            {error}
          </div>
        )}

        {/* Success */}
        {success && (
          <div
            role="status"
            className="flex items-start gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700 dark:border-green-900 dark:bg-green-950/30 dark:text-green-300"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            {success}
          </div>
        )}

        {/* Submit */}
        <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 dark:border-slate-800 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={handleReset}
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RefreshCw className="h-4 w-4" />
            Reset Changes
          </button>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                {uploading ? "Uploading Image..." : "Saving..."}
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                Save Changes
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
