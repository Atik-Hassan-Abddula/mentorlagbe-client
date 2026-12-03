
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Wallet,
  UserRoundCheck,
} from "lucide-react";

import { SiteHeader } from "@/components/layout/site-header";

const subjects = [
  {
    name: "Mathematics",
    description: "Build strong problem-solving skills",
    icon: Target,
  },
  {
    name: "English",
    description: "Improve language and communication",
    icon: BookOpen,
  },
  {
    name: "Science",
    description: "Explore science with confidence",
    icon: Sparkles,
  },
  {
    name: "Physics",
    description: "Understand concepts and theories",
    icon: GraduationCap,
  },
  {
    name: "Chemistry",
    description: "Learn through practical concepts",
    icon: ShieldCheck,
  },
  {
    name: "ICT",
    description: "Develop essential digital skills",
    icon: Users,
  },
];

const studentSteps = [
  {
    number: "01",
    title: "Explore Tuitions",
    description:
      "Browse available tuition opportunities and discover tutors that match your learning needs.",
    icon: Search,
  },
  {
    number: "02",
    title: "Apply to a Tuition",
    description:
      "Choose the right opportunity and submit your application with your information.",
    icon: UserRoundCheck,
  },
  {
    number: "03",
    title: "Start Learning",
    description:
      "Connect with your selected tutor and take the next step in your learning journey.",
    icon: GraduationCap,
  },
];

const tutorSteps = [
  {
    number: "01",
    title: "Create Your Profile",
    description:
      "Showcase your education, experience, skills, and teaching preferences.",
    icon: UserRoundCheck,
  },
  {
    number: "02",
    title: "Find Opportunities",
    description:
      "Explore tuition listings that match your subject and preferred location.",
    icon: Search,
  },
  {
    number: "03",
    title: "Apply & Teach",
    description:
      "Apply for suitable tuition opportunities and grow your teaching career.",
    icon: GraduationCap,
  },
];

const features = [
  {
    icon: ShieldCheck,
    title: "Trusted Platform",
    description:
      "A structured platform designed to help students and tutors connect with confidence.",
  },
  {
    icon: Search,
    title: "Easy Discovery",
    description:
      "Explore tuition opportunities using relevant subjects, locations, and preferences.",
  },
  {
    icon: Wallet,
    title: "Flexible Opportunities",
    description:
      "Discover teaching opportunities that align with your availability and expectations.",
  },
  {
    icon: Users,
    title: "Student & Tutor Focused",
    description:
      "Purpose-built experiences for both learners and educators.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="reveal mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
        {eyebrow}
      </p>

      <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
        {title}
      </h2>

      <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-400">
        {description}
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
      <SiteHeader />

      <main>
        {/* Hero Section */}
        <section className="relative isolate overflow-hidden bg-slate-50 dark:bg-slate-950">
          <div className="pointer-events-none absolute -left-32 top-10 -z-10 size-96 rounded-full bg-blue-400/15 blur-3xl" />
          <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 size-96 rounded-full bg-indigo-400/15 blur-3xl" />

          <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:gap-16 lg:py-32">
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300">
                <Sparkles className="size-4" />
                Smart Tuition & Mentorship Platform
              </div>

              <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
                Find the Right Tutor.
                <span className="mt-2 block bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
                  Shape Your Future.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 dark:text-slate-400 sm:text-lg">
                Your learning journey deserves the right guidance. Discover
                tuition opportunities, connect with tutors, and make every
                learning moment count with MentorLagbe.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/tuitions"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition duration-200 motion-safe:hover:-translate-y-0.5 hover:bg-blue-700 active:scale-[0.99]"
                >
                  <Search className="size-4" />
                  Browse Tuitions
                  <ArrowRight className="size-4" />
                </Link>

                <Link
                  href="/sign-up"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-7 text-sm font-semibold text-slate-800 transition duration-200 hover:border-blue-400 hover:bg-blue-50 motion-safe:active:scale-[0.99] dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:border-blue-700 dark:hover:bg-slate-800"
                >
                  Become a Tutor
                  <GraduationCap className="size-4" />
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600 dark:text-slate-400">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-blue-600" />
                  Easy to get started
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-blue-600" />
                  Student & Tutor focused
                </span>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute inset-8 rounded-full bg-blue-500/20 blur-3xl" />

              <div className="relative rounded-[2rem] border border-slate-200 bg-white p-5 shadow-2xl shadow-blue-950/10 dark:border-slate-800 dark:bg-slate-900 sm:p-7">
                <div className="flex items-center justify-between border-b border-slate-100 pb-5 dark:border-slate-800">
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Your Learning Journey
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      One platform, better possibilities
                    </p>
                  </div>

                  <div className="flex size-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                    <GraduationCap className="size-6" />
                  </div>
                </div>

                <div className="my-6 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
                      Learning starts here
                    </span>
                    <Sparkles className="size-5 text-blue-100" />
                  </div>

                  <h3 className="mt-8 text-2xl font-bold">
                    Learn Better.
                    <br />
                    Grow Faster.
                  </h3>

                  <p className="mt-3 max-w-xs text-sm leading-6 text-blue-100">
                    Find guidance that matches your goals and ambitions.
                  </p>

                  <div className="mt-7 flex items-center gap-2 text-sm font-semibold">
                    Explore opportunities
                    <ArrowRight className="size-4" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-100 p-4 dark:border-slate-800">
                    <div className="mb-3 flex size-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
                      <BookOpen className="size-5" />
                    </div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      Learn
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      Discover subjects
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-100 p-4 dark:border-slate-800">
                    <div className="mb-3 flex size-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                      <Users className="size-5" />
                    </div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      Connect
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      Meet educators
                    </p>
                  </div>
                </div>
              </div>

              <div className="float-soft absolute -bottom-5 -left-4 hidden items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-800 dark:bg-slate-900 sm:flex">
                <div className="flex size-10 items-center justify-center rounded-full bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400">
                  <CheckCircle2 className="size-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    Your goals matter
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Start your journey today
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Platform Highlights */}
        <section className="border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/40">
          <div className="reveal mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-9 sm:px-6 md:grid-cols-4">
            {[
              { value: "Students", label: "Find learning support" },
              { value: "Tutors", label: "Discover teaching roles" },
              { value: "Flexible", label: "Explore opportunities" },
              { value: "Simple", label: "Easy platform experience" },
            ].map((item) => (
              <div key={item.value} className="text-center">
                <p className="text-xl font-bold text-blue-600 dark:text-blue-400 sm:text-2xl">
                  {item.value}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Subjects */}
        <section className="px-4 py-20 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Explore Subjects"
              title="Discover What You Want to Learn"
              description="Explore different academic subjects and find learning opportunities that match your interests and goals."
            />

            <div className="reveal-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {subjects.map((subject) => {
                const Icon = subject.icon;

                return (
                  <Link
                    href="/tuitions"
                    key={subject.name}
                    className="reveal group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 motion-safe:hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-950/5 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-800"
                  >
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-950 dark:text-blue-400">
                      <Icon className="size-6" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-slate-900 dark:text-white">
                        {subject.name}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                        {subject.description}
                      </p>
                    </div>

                    <ArrowRight className="mt-1 size-4 shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600" />
                  </Link>
                );
              })}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/tuitions"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
              >
                Explore All Tuitions
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section
          id="how-it-works"
          className="bg-slate-50 px-4 py-20 dark:bg-slate-900/50 sm:px-6 sm:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="How It Works"
              title="A Simple Path to Better Opportunities"
              description="Whether you are a student or a tutor, MentorLagbe makes getting started straightforward."
            />

            <div className="reveal-grid grid gap-10 lg:grid-cols-2">
              <div className="reveal rounded-3xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-950 sm:p-9">
                <div className="mb-8 flex items-center gap-3">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                    <GraduationCap className="size-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      For Students
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Find the right learning support
                    </p>
                  </div>
                </div>

                <div className="space-y-7">
                  {studentSteps.map((step) => {
                    const Icon = step.icon;

                    return (
                      <div key={step.number} className="flex gap-4">
                        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                          <Icon className="size-5" />
                        </div>

                        <div>
                          <p className="text-xs font-bold tracking-wider text-blue-600 dark:text-blue-400">
                            STEP {step.number}
                          </p>
                          <h4 className="mt-1 font-semibold text-slate-900 dark:text-white">
                            {step.title}
                          </h4>
                          <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <Link
                  href="/tuitions"
                  className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400"
                >
                  Find a Tuition
                  <ArrowRight className="size-4" />
                </Link>
              </div>

              <div className="reveal rounded-3xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-950 sm:p-9">
                <div className="mb-8 flex items-center gap-3">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
                    <UserRoundCheck className="size-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      For Tutors
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Grow your teaching career
                    </p>
                  </div>
                </div>

                <div className="space-y-7">
                  {tutorSteps.map((step) => {
                    const Icon = step.icon;

                    return (
                      <div key={step.number} className="flex gap-4">
                        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
                          <Icon className="size-5" />
                        </div>

                        <div>
                          <p className="text-xs font-bold tracking-wider text-indigo-600 dark:text-indigo-400">
                            STEP {step.number}
                          </p>
                          <h4 className="mt-1 font-semibold text-slate-900 dark:text-white">
                            {step.title}
                          </h4>
                          <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <Link
                  href="/sign-up"
                  className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  Join as a Tutor
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Why MentorLagbe */}
        <section className="px-4 py-20 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Why MentorLagbe"
              title="Learning and Teaching, Made Easier"
              description="A focused platform experience that helps students and tutors discover opportunities and connect more easily."
            />

            <div className="reveal-grid grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="reveal rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 motion-safe:hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-950/5 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-900"
                  >
                    <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                      <Icon className="size-6" />
                    </div>

                    <h3 className="font-semibold text-slate-900 dark:text-white">
                      {feature.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Location and Flexibility */}
        <section className="bg-slate-50 px-4 py-16 dark:bg-slate-900/50 sm:px-6">
          <div className="reveal mx-auto flex max-w-6xl flex-col gap-8 rounded-3xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-950 md:flex-row md:items-center md:justify-between md:p-12">
            <div className="max-w-2xl">
              <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                <MapPin className="size-6" />
              </div>

              <h2 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                Find Opportunities That Match Your Needs
              </h2>

              <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
                Explore tuition opportunities by subject, location, and
                learning preferences. Find an option that works for you.
              </p>
            </div>

            <Link
              href="/tuitions"
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white transition duration-200 motion-safe:hover:-translate-y-0.5 hover:bg-blue-700 active:scale-[0.99]"
            >
              Explore Tuitions
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>

        {/* Pricing Preview */}
        <section className="px-4 py-20 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Flexible Plans"
              title="Explore Plans That Fit Your Goals"
              description="Discover the available platform plans and choose an option that suits your needs."
            />

            <div className="reveal-grid mx-auto grid max-w-3xl gap-6 md:grid-cols-2">
              <div className="reveal rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-950/5 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                  Free Plan
                </p>

                <h3 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
                  Free
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                  Get started with the essential platform experience.
                </p>

                <Link
                  href="/sign-up"
                  className="mt-8 inline-flex h-11 w-full items-center justify-center rounded-xl border border-slate-300 text-sm font-semibold text-slate-800 transition duration-200 hover:border-blue-400 hover:bg-blue-50 motion-safe:active:scale-[0.99] dark:border-slate-700 dark:text-white dark:hover:bg-slate-800"
                >
                  Get Started
                </Link>
              </div>

              <div className="reveal relative overflow-hidden rounded-2xl border border-blue-600 bg-gradient-to-br from-blue-700 to-indigo-800 p-7 text-white shadow-xl shadow-blue-950/15 transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-950/25">
                <div className="absolute -right-10 -top-10 size-40 rounded-full bg-white/10 blur-2xl" />

                <div className="relative">
                  <p className="text-sm font-semibold text-blue-100">
                    Pro Plan
                  </p>

                  <h3 className="mt-3 text-3xl font-bold">
                    Pro
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-blue-100">
                    Explore additional platform benefits with a Pro
                    subscription.
                  </p>

                  <Link
                    href="/pricing"
                    className="mt-8 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-white text-sm font-semibold text-blue-700 transition duration-200 hover:bg-blue-50 motion-safe:active:scale-[0.99]"
                  >
                    Explore Pro Plans
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-4 pb-20 sm:px-6 sm:pb-24">
          <div className="reveal relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-700 via-blue-700 to-indigo-800 px-6 py-16 text-center text-white shadow-xl shadow-blue-950/10 sm:px-12 sm:py-20">
            <div className="pointer-events-none absolute -left-20 -top-20 size-64 rounded-full bg-white/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -right-20 size-64 rounded-full bg-indigo-300/20 blur-3xl" />

            <div className="relative mx-auto max-w-2xl">
              <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-2xl bg-white/15">
                <GraduationCap className="size-8" />
              </div>

              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Your Next Opportunity Starts Here
              </h2>

              <p className="mt-5 leading-7 text-blue-100">
                Whether you want to find the right tutor or share your
                knowledge, take the first step with MentorLagbe.
              </p>

              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/sign-up"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-7 text-sm font-semibold text-blue-700 transition duration-200 motion-safe:hover:-translate-y-0.5 hover:bg-blue-50 active:scale-[0.99]"
                >
                  Join MentorLagbe
                  <ArrowRight className="size-4" />
                </Link>

                <Link
                  href="/tuitions"
                  className="inline-flex h-12 items-center justify-center rounded-xl border border-white/40 px-7 text-sm font-semibold text-white transition duration-200 hover:bg-white/10 motion-safe:active:scale-[0.99]"
                >
                  Browse Tuitions
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
