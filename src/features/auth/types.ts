
export type UserRole = "student" | "tutor" | "admin";

export type UserPlan = "free" | "pro";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  image?: string | null;
  phone?: string;
  bio?: string;
  plan?: UserPlan;
};

export type AuthContextValue = {
  /** Application user from the token exchange or signup, or null when signed out. */
  user: AuthUser | null;

  /** Application role from the JWT payload. */
  role: UserRole | null;

  /** Application JWT, kept in memory only (never persisted). */
  token: string | null;

  /** True only when a Better Auth session and an application JWT both exist. */
  isAuthenticated: boolean;

  /** True while the session or the application token is being loaded. */
  isLoading: boolean;

  /** Message describing why authentication could not be completed. */
  error: string | null;

  /** Re-checks the session and requests a new application JWT. */
  refresh: () => void;

  /** Invalidates the Better Auth session and clears the in-memory JWT. */
  logout: () => Promise<void>;

  /** Returns the current authenticated user after session synchronization. */
  syncSession: () => Promise<AuthUser | null>;

  /** Adopts the JWT and user returned by signup after confirming the active session. */
  setAuthenticatedUser: (token: string, user: AuthUser) => Promise<boolean>;
};
