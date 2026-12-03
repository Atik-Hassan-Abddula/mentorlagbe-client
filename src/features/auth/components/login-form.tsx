
"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowRight, LoaderCircle, LogIn } from "lucide-react";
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
import { authClient } from "@/lib/auth-client";
import { getLoginErrorDetails } from "../auth-errors";
import { showLoginErrorToast, showLoginSuccessToast } from "../auth-toast";
import {
  LOGIN_FIELD_ORDER,
  validateLogin,
  validateLoginField,
  type LoginField,
  type LoginFormErrors,
  type LoginFormValues,
} from "../login-validation";
import { getDashboardPathForRole } from "../redirect-paths";
import { useAuth } from "../use-auth";
import { PasswordField } from "./password-field";

const INITIAL_VALUES: LoginFormValues = {
  email: "",
  password: "",
  rememberMe: false,
};

export function LoginForm() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading, syncSession } = useAuth();
  const formId = useId();

  const [values, setValues] = useState<LoginFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<LoginFormErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submittingRef = useRef(false);
  const hasSubmittedSuccessRef = useRef(false);

  useEffect(() => {
    if (
      isLoading ||
      !isAuthenticated ||
      !user ||
      hasSubmittedSuccessRef.current
    ) {
      return;
    }

    router.replace(getDashboardPathForRole(user.role));
  }, [isAuthenticated, isLoading, router, user]);

  function fieldId(field: LoginField | "rememberMe") {
    return `${formId}-${field}`;
  }

  function focusField(field: LoginField) {
    document.getElementById(fieldId(field))?.focus();
  }

  function updateField<K extends keyof LoginFormValues>(
    field: K,
    value: LoginFormValues[K],
  ) {
    setValues((previous) => ({ ...previous, [field]: value }));

    if (field === "email" || field === "password") {
      const errorKey: LoginField = field;

      setErrors((previous) => {
        if (!previous[errorKey]) return previous;

        const next = { ...previous };
        delete next[errorKey];
        return next;
      });
    }

    setFormError(null);
  }

  function handleBlur(field: LoginField) {
    const message = validateLoginField(field, values);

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

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submittingRef.current) return;

    setFormError(null);

    const nextErrors = validateLogin(values);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);

      const firstInvalidField = LOGIN_FIELD_ORDER.find(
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
      const signInResult = await authClient.signIn.email({
        email: values.email.trim(),
        password: values.password,
        rememberMe: values.rememberMe,
      });

      if (signInResult.error) {
        const details = getLoginErrorDetails(signInResult.error);
        setFormError(details.description);
        showLoginErrorToast(details.title, details.description);
        return;
      }

      const authenticatedUser = await syncSession();

      if (!authenticatedUser) {
        const message =
          "Your credentials were accepted, but we couldn't establish your session. Please try again.";

        setFormError(message);
        showLoginErrorToast("Login Failed", message);
        return;
      }

      hasSubmittedSuccessRef.current = true;
      showLoginSuccessToast();

      router.push(getDashboardPathForRole(authenticatedUser.role));
    } catch (error: unknown) {
      const details = getLoginErrorDetails(error);

      setFormError(details.description);
      showLoginErrorToast(details.title, details.description);
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  if (!isLoading && isAuthenticated && user) {
    return (
      <Card className="w-full rounded-2xl border-0 bg-white py-10 shadow-xl shadow-slate-900/[0.05] ring-1 ring-slate-200/80 dark:bg-slate-900">
        <CardContent className="flex flex-col items-center gap-3 text-center text-sm font-medium text-slate-600 dark:text-slate-300">
          <LoaderCircle
            className="size-6 animate-spin text-primary"
            aria-hidden="true"
          />
          <p>Redirecting to your dashboard...</p>
        </CardContent>
      </Card>
    );
  }

  const emailErrorId = `${fieldId("email")}-error`;

  return (
    <Card className="w-full gap-0 overflow-hidden rounded-2xl border-0 bg-white py-0 shadow-xl shadow-slate-900/[0.05] ring-1 ring-slate-200/80 dark:bg-slate-900">
      <CardHeader className="gap-3 px-6 pt-7 pb-0 sm:px-8 sm:pt-8">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-blue-50 text-primary ring-1 ring-blue-100 dark:bg-blue-950/60 dark:ring-blue-900 dark:text-blue-400">
            <LogIn className="size-5" aria-hidden="true" />
          </span>

          <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-primary ring-1 ring-blue-100 dark:bg-blue-950/60 dark:text-blue-300 dark:ring-blue-900">
            Member sign in
          </span>
        </div>

        <CardTitle className="text-2xl font-semibold leading-tight tracking-tight text-slate-900 dark:text-white">
          <h1>Welcome Back!</h1>
        </CardTitle>

        <CardDescription className="text-sm leading-6 text-slate-500 dark:text-slate-400">
          Sign in to continue your MentorLagbe journey.
        </CardDescription>
      </CardHeader>

      <CardContent className="px-6 pt-6 sm:px-8">
        <form
          noValidate
          onSubmit={handleSubmit}
          className="space-y-5"
          aria-label="Sign in form"
        >
          {formError ? (
            <Alert
              variant="destructive"
              className="border-destructive/25 bg-destructive/5"
            >
              <AlertCircle aria-hidden="true" />
              <AlertTitle>Sign in unsuccessful</AlertTitle>
              <AlertDescription>{formError}</AlertDescription>
            </Alert>
          ) : null}

          <div className="space-y-2">
            <Label
              htmlFor={fieldId("email")}
              className="text-slate-700 dark:text-slate-200"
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
              aria-describedby={errors.email ? emailErrorId : undefined}
              onChange={(event) => updateField("email", event.target.value)}
              onBlur={() => handleBlur("email")}
              className="h-11 bg-white text-slate-900 caret-slate-900 placeholder:text-slate-500 dark:bg-slate-900 dark:text-slate-100 dark:caret-slate-100 dark:placeholder:text-slate-400 md:text-sm"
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

          <PasswordField
            id={fieldId("password")}
            name="password"
            label="Password"
            value={values.password}
            autoComplete="current-password"
            placeholder="Enter your password"
            error={errors.password}
            disabled={isSubmitting}
            onChange={(value) => updateField("password", value)}
            onBlur={() => handleBlur("password")}
          />

          <div className="flex items-center gap-3">
            <Checkbox
              id={fieldId("rememberMe")}
              checked={values.rememberMe}
              disabled={isSubmitting}
              onCheckedChange={(checked) =>
                updateField("rememberMe", checked === true)
              }
            />

            <Label
              htmlFor={fieldId("rememberMe")}
              className="text-sm font-normal text-slate-600 dark:text-slate-300"
            >
              Remember me on this device
            </Label>
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="h-11 w-full gap-2 text-base font-medium shadow-sm"
          >
            {isSubmitting ? (
              <>
                <LoaderCircle className="size-4 animate-spin" />
                Signing in...
              </>
            ) : (
              <>
                Sign In
                <ArrowRight className="size-4" />
              </>
            )}
          </Button>
        </form>
      </CardContent>

      <CardFooter className="mt-6 flex-col gap-4 border-t border-slate-100 bg-slate-50/70 px-6 py-5 dark:border-slate-800 dark:bg-slate-950 sm:px-8">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Don&apos;t have an account? Sign Up below
        </p>

        <Separator className="bg-slate-200 dark:bg-slate-800" />

        <div className="flex w-full flex-col gap-2 text-center text-sm sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/signup/student"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Student Signup
          </Link>

          <Link
            href="/signup/tutor"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Tutor Signup
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}
