import { SiteHeader } from "@/components/layout/site-header";
import { HomeAuthActions } from "@/components/shared/home-auth-actions";

export default function Home() {
  return (
    <div className="flex min-h-svh flex-1 flex-col bg-slate-50">
      <SiteHeader />
      <main className="flex flex-1 flex-col items-center justify-center gap-3 px-6 py-16 text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-slate-900">
          MentorLagbe
        </h1>
        <p className="text-slate-600">
          Smart Tuition &amp; Mentorship Platform
        </p>
        <HomeAuthActions />
      </main>
    </div>
  );
}
