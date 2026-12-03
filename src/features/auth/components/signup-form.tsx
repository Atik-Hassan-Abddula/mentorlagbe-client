
"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowRight, LoaderCircle } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

import { apiRequest } from "@/services/api";
import { useAuth } from "../use-auth";
import { getSignupErrorDetails } from "../auth-errors";
import {
  showSignupErrorToast,
  showSignupSuccessToast,
} from "../auth-toast";
import { getDashboardPathForRole } from "../redirect-paths";
import {
  SIGNUP_ROLES,
  type SignupRole,
} from "../signup-config";
import {
  SIGNUP_FIELD_ORDER,
  validateSignup,
  validateSignupField,
  type SignupField,
  type SignupFormErrors,
  type SignupFormValues,
} from "../signup-validation";
import type { AuthUser } from "../types";

import { PasswordField } from "./password-field";
import { RoleSwitch } from "./role-switch";

type SignupUser = Omit<AuthUser, "role"> & {
  role: SignupRole;
};

type SignupResponse = {
  token: string;
  user: SignupUser;
};

const INITIAL_VALUES: SignupFormValues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  acceptedTerms: false,
};

export function SignupForm({ role }: { role: SignupRole }) {
  const config = SIGNUP_ROLES[role];
  const Icon = config.icon;

  const router = useRouter();
  const { setAuthenticatedUser } = useAuth();
  const formId = useId();

  const [values, setValues] =
    useState<SignupFormValues>(INITIAL_VALUES);

  const [errors, setErrors] =
    useState<SignupFormErrors>({});

  const [formError, setFormError] =
    useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const submittingRef = useRef(false);

  function fieldId(field: SignupField) {
    return `${formId}-${field}`;
  }

  function focusField(field: SignupField) {
    document.getElementById(fieldId(field))?.focus();
  }

  function updateField<K extends SignupField>(
    field: K,
    value: SignupFormValues[K],
  ) {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => {
      if (!previous[field] && field !== "password") {
        return previous;
      }

      const next = { ...previous };

      delete next[field];

      if (field === "password") {
        delete next.confirmPassword;
      }

      return next;
    });

    setFormError(null);
  }

  function handleBlur(field: SignupField) {
    const message = validateSignupField(field, values);

    setErrors((previous) => {
      const next = { ...previous };

      if (message) {
        next[field] = message;
      } else {
        delete next[field];
      }

      return next;
    });
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (submittingRef.current) {
      return;
    }

    setFormError(null);

    const nextErrors = validateSignup(values);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);

      const firstInvalidField = SIGNUP_FIELD_ORDER.find(
        (field) => nextErrors[field],
      );

      if (firstInvalidField) {
        focusField(firstInvalidField);
      }

      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      const response = await apiRequest<SignupResponse>(
        config.endpoint,
        {
          method: "POST",
          credentials: "include",
          body: {
            name: values.name.trim(),
            email: values.email.trim(),
            password: values.password,
          },
        },
      );

      let adopted = false;

      try {
        adopted = await setAuthenticatedUser(
          response.token,
          response.user,
        );
      } catch {
        adopted = false;
      }

      if (!adopted) {
        const message =
          "Your account was created, but we couldn't establish your session. Please sign in or refresh the page.";

        setFormError(message);

        showSignupErrorToast(
          "Session Verification Failed",
          message,
        );

        return;
      }

      showSignupSuccessToast();

      router.push(
        getDashboardPathForRole(response.user.role),
      );
    } catch (error: unknown) {
      const details = getSignupErrorDetails(error);

      setFormError(details.description);

      showSignupErrorToast(
        details.title,
        details.description,
      );
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  const nameErrorId = `${fieldId("name")}-error`;
  const emailErrorId = `${fieldId("email")}-error`;
  const termsErrorId = `${fieldId("acceptedTerms")}-error`;

  return (
    <Card className="w-full border border-slate-200 bg-white text-slate-900 shadow-xl shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <CardHeader className="gap-3 px-6 pt-7 pb-0 sm:px-8 sm:pt-8">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-blue-50 text-primary ring-1 ring-blue-100 dark:bg-blue-950/60 dark:ring-blue-900 dark:text-blue-400">
            <Icon className="size-5" aria-hidden="true" />
          </span>

          <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-primary ring-1 ring-blue-100 dark:bg-blue-950/60 dark:text-blue-300 dark:ring-blue-900">
            {config.label}
          </span>
        </div>

        <CardTitle className="text-2xl font-semibold leading-tight tracking-tight text-slate-900 dark:text-slate-100">
          <h1>{config.title}</h1>
        </CardTitle>

        <CardDescription className="text-sm leading-6 text-slate-500 dark:text-slate-400">
          {config.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="px-6 pt-6 sm:px-8">
        <RoleSwitch activeRole={role} />

        <form
          noValidate
          onSubmit={handleSubmit}
          className="mt-6 space-y-5"
          aria-label={`${config.label} signup form`}
        >
          {formError ? (
            <Alert
              variant="destructive"
              className="border-destructive/25 bg-destructive/5"
            >
              <AlertCircle aria-hidden="true" />

              <AlertTitle>
                We couldn&apos;t complete your signup
              </AlertTitle>

              <AlertDescription>
                {formError}
              </AlertDescription>
            </Alert>
          ) : null}

          {/* Full Name */}
          <div className="space-y-2">
            <Label
              htmlFor={fieldId("name")}
              className="text-slate-700 dark:text-slate-300"
            >
              Full name
            </Label>

            <Input
              id={fieldId("name")}
              name="name"
              type="text"
              value={values.name}
              autoComplete="name"
              placeholder="e.g. Ayesha Rahman"
              required
              minLength={2}
              maxLength={100}
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={
                errors.name ? nameErrorId : undefined
              }
              onChange={(event) =>
                updateField("name", event.target.value)
              }
              onBlur={() => handleBlur("name")}
              className="h-11 bg-white text-base shadow-xs placeholder:text-slate-500 dark:bg-slate-900 dark:placeholder:text-slate-400 md:text-sm"
            />

            {errors.name ? (
              <p
                id={nameErrorId}
                role="alert"
                className="text-xs font-medium text-destructive"
              >
                {errors.name}
              </p>
            ) : null}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label
              htmlFor={fieldId("email")}
              className="text-slate-700 dark:text-slate-300"
            >
              Email address
            </Label>

            <Input
              id={fieldId("email")}
              name="email"
              type="email"
              value={values.email}
              autoComplete="email"
              inputMode="email"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="you@example.com"
              required
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? emailErrorId : undefined
              }
              onChange={(event) =>
                updateField("email", event.target.value)
              }
              onBlur={() => handleBlur("email")}
              className="h-11 bg-white text-base shadow-xs placeholder:text-slate-500 dark:bg-slate-900 dark:placeholder:text-slate-400 md:text-sm"
            />

            {errors.email ? (
              <p
                id={emailErrorId}
                role="alert"
                className="text-xs font-medium text-destructive"
              >
                {errors.email}
              </p>
            ) : null}
          </div>

          {/* Password */}
          <PasswordField
            id={fieldId("password")}
            name="password"
            label="Password"
            value={values.password}
            autoComplete="new-password"
            placeholder="At least 8 characters"
            minLength={8}
            maxLength={128}
            error={errors.password}
            disabled={isSubmitting}
            onChange={(value) =>
              updateField("password", value)
            }
            onBlur={() => handleBlur("password")}
          />

          {/* Confirm Password */}
          <PasswordField
            id={fieldId("confirmPassword")}
            name="confirmPassword"
            label="Confirm password"
            value={values.confirmPassword}
            autoComplete="new-password"
            placeholder="Re-enter your password"
            minLength={8}
            maxLength={128}
            error={errors.confirmPassword}
            disabled={isSubmitting}
            onChange={(value) =>
              updateField("confirmPassword", value)
            }
            onBlur={() => handleBlur("confirmPassword")}
          />

          {/* Terms and Conditions */}
          <div className="space-y-1.5">
            <div className="flex items-start gap-3">
              <Checkbox
                id={fieldId("acceptedTerms")}
                checked={values.acceptedTerms}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.acceptedTerms)}
                aria-describedby={
                  errors.acceptedTerms
                    ? termsErrorId
                    : undefined
                }
                onCheckedChange={(checked) =>
                  updateField(
                    "acceptedTerms",
                    checked === true,
                  )
                }
                onBlur={() =>
                  handleBlur("acceptedTerms")
                }
                className="mt-0.5"
              />

              <Label
                htmlFor={fieldId("acceptedTerms")}
                className="text-sm font-normal leading-5 text-slate-600 dark:text-slate-300"
              >
                I agree to the{" "}
                <span className="font-medium text-slate-800 dark:text-slate-100">
                  Terms and Conditions
                </span>{" "}
                and{" "}
                <span className="font-medium text-slate-800 dark:text-slate-100">
                  Privacy Policy
                </span>
                .
              </Label>
            </div>

            {errors.acceptedTerms ? (
              <p
                id={termsErrorId}
                role="alert"
                className="text-xs font-medium text-destructive"
              >
                {errors.acceptedTerms}
              </p>
            ) : null}
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="h-11 w-full gap-2 text-base font-medium shadow-sm"
          >
            {isSubmitting ? (
              <>
                <LoaderCircle
                  className="size-4 animate-spin"
                  aria-hidden="true"
                />
                Creating account...
              </>
            ) : (
              <>
                {config.submitLabel}

                <ArrowRight
                  className="size-4"
                  aria-hidden="true"
                />
              </>
            )}
          </Button>
        </form>
      </CardContent>

      <CardFooter className="mt-6 flex-col gap-4 border-t border-slate-100 bg-slate-50/70 px-6 py-5 dark:border-slate-800 dark:bg-slate-900/50 sm:px-8">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Sign In
          </Link>
        </p>

        <Separator className="bg-slate-200 dark:bg-slate-700" />

        <p className="text-sm text-slate-500 dark:text-slate-400">
          {config.switchPrompt}{" "}
          <Link
            href={config.switchHref}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            {config.switchLabel}
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
