"use client";

import Link from "next/link";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { BrandMark } from "@/features/auth/components/brand-mark";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Browse Tuitions", href: "/tuitions" },
  { label: "Pricing / Pro Plans", href: "/pricing" },
  { label: "How It Works", href: "/#how-it-works" },
];

function XBrandIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 bg-white text-slate-600 transition-colors duration-200 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand section */}
          <div className="space-y-4">
            <BrandMark />
            <p className="max-w-xs text-sm leading-6 text-slate-500 dark:text-slate-400">
              Connecting students with the right tutors for a brighter future.
            </p>
          </div>

          {/* Quick navigation */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              Quick Links
            </h2>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact information (clearly labeled placeholders) */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              Contact
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 size-4 shrink-0 text-blue-600 dark:text-blue-400"
                  aria-hidden="true"
                />
                <span>contact@mentorlagbe.example (Placeholder)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 size-4 shrink-0 text-blue-600 dark:text-blue-400"
                  aria-hidden="true"
                />
                <span>+880 1XXX-XXXXXX (Placeholder)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-blue-600 dark:text-blue-400"
                  aria-hidden="true"
                />
                <span>Dhaka, Bangladesh (Placeholder)</span>
              </li>
            </ul>
          </div>

          {/* Social links */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              Connect
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Follow platform updates and community announcements.
            </p>
            <div id="footer-social" className="flex items-center gap-2.5 pt-1">
              <a
                href="#footer-social"
                aria-label="X (social profile placeholder)"
                title="X profile (placeholder)"
                className="flex size-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-800 dark:hover:bg-blue-950/60 dark:hover:text-blue-400"
              >
                <XBrandIcon className="size-4" />
              </a>
              <a
                href="#footer-social"
                aria-label="Website (placeholder)"
                title="Website (placeholder)"
                className="flex size-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-800 dark:hover:bg-blue-950/60 dark:hover:text-blue-400"
              >
                <Globe className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 pt-6 text-center text-xs text-slate-500 sm:flex-row dark:border-slate-800 dark:text-slate-400">
          <p>&copy; {currentYear} MentorLagbe. All rights reserved.</p>
          <p>Smart Tuition &amp; Mentorship Platform</p>
        </div>
      </div>
    </footer>
  );
}
