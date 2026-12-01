import { SiteHeader } from "@/components/layout/site-header";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-svh flex-1 flex-col bg-slate-50">
      <SiteHeader />
      {children}
    </div>
  );
}
