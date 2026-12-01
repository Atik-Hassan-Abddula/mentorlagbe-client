import { createAuthClient } from "better-auth/react";

const apiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");
const baseURL = apiUrl ? `${apiUrl}/api/auth` : "/api/auth";

export const authClient = createAuthClient({
  baseURL,
  // The frontend and API run on different origins, so every Better Auth
  // request (session, sign-in, sign-out) must send the session cookie.
  fetchOptions: {
    credentials: "include",
  },
});
