"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface User {
  id: number;
  full_name: string;
  email: string;
  role: "SUPER_ADMIN" | "ADMIN";
}

const page = () => {
  const [stats, setStats] = useState({
    caseStudy: 0,
    pendingComments: 0,
    users: 0,
    categories: 0,
    Performers: 0,
    PerformersCategories: 0,
  });
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    fetchDashboard();
    fetchuser();
  }, []);

  const fetchuser = async () => {
    try {
      const response = await fetch("/api/auth/me");
      const result = await response.json();

      if (result.success) {
        setUser(result.user);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const fetchDashboard = async () => {
    try {
      const response = await fetch("/api/dashboard");

      const result = await response.json();
      console.log(result);

      if (result.success) {
        setStats(result.data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (

<div className="space-y-8">
  {/* Welcome Section */}
  <div
    className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#181616] p-6 sm:p-8
      shadow-[0_8px_30px_rgba(0,0,0,0.3)]
      transition-all duration-300 hover:border-[#C9AC8C]/30
      animate-in fade-in slide-in-from-bottom-3"
  >
    {/* Decorative Accent */}
    <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-[#C9AC8C]/6 blur-3xl" />

    <div className="relative">
      <div className="mb-3 flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-[#C9AC8C]" />
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9AC8C]">
          Green Hill Administration
        </span>
      </div>

      <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
        Dashboard
      </h1>

      <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray-400 sm:text-base">
        Welcome to the Green Hill Admin Panel. Manage your content,
        entertainment, users, and audience engagement from one place.
      </p>
    </div>
  </div>

  {/* Statistics Section */}
  <section className="space-y-4">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-lg font-semibold text-white">
          Overview
        </h2>
        <p className="mt-1 text-sm text-gray-400">
          Your platform statistics at a glance
        </p>
      </div>

      <span className="rounded-full border border-[#C9AC8C]/20 bg-[#C9AC8C]/6 px-3 py-1 text-xs font-medium text-[#C9AC8C]">
        Live Overview
      </span>
    </div>

    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {[
        { title: "Case Study", value: stats.caseStudy },
        { title: "Pending Comments", value: stats.pendingComments },
        { title: "Users", value: stats.users },
        { title: "Categories", value: stats.categories },
        { title: "Performers", value: stats.Performers },
        {
          title: "Performers Categories",
          value: stats.PerformersCategories,
        },
      ].map((item, index) => (
        <div
          key={item.title}
          style={{ animationDelay: `${index * 80}ms` }}
          className="group relative overflow-hidden rounded-xl border border-white/10
            bg-[#181616] p-6
            shadow-[0_4px_20px_rgba(0,0,0,0.2)]
            transition-all duration-300 ease-out
            hover:-translate-y-1 hover:border-[#C9AC8C]/50
            hover:shadow-[0_12px_30px_rgba(201,172,140,0.10)]
            animate-in fade-in slide-in-from-bottom-2"
        >

          <div
    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0
      bg-[#C9AC8C] opacity-0
      transition-all duration-500 ease-out
      group-hover:scale-x-100 group-hover:opacity-100"
  />
          <p className="text-center text-md font-medium text-gray-400 transition-colors duration-300 group-hover:text-[#C9AC8C]">
            {item.title}
          </p>

          {/* Accent Line */}
          <div className="mx-auto my-4 h-0.5 w-12 rounded-full bg-[#C9AC8C]/70 transition-all duration-300 group-hover:w-20 group-hover:bg-[#C9AC8C]" />

          <h3 className="text-center text-3xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-[#C9AC8C]">
            {loading ? "..." : item.value}
          </h3>
        </div>
      ))}
    </div>
  </section>

  {/* Quick Actions */}
  <section
    className="rounded-2xl border border-white/10 bg-[#181616] p-6 sm:p-8
      shadow-[0_8px_30px_rgba(0,0,0,0.2)]
      transition-all duration-300 hover:border-[#C9AC8C]/20
      animate-in fade-in slide-in-from-bottom-3"
  >
    <div className="mb-6">
      <h2 className="text-lg font-semibold text-white">
        Quick Actions
      </h2>
      <p className="mt-1 text-sm text-gray-400">
        Quickly access frequently used admin features.
      </p>
    </div>

    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {[
        {
          label: "Add Case Study",
          href: "case-studies",
          icon: "＋",
        },
        {
          label: "Manage Comments",
          href: "comments",
          icon: "☰",
        },
        {
          label: "Manage Emails",
          href: "mails",
          icon: "✉",
        },
        {
          label: "Add Entertainment",
          href: "entertainment",
          icon: "✦",
        },
        ...(user?.role === "SUPER_ADMIN"
          ? [
              {
                label: "Add User",
                href: "users",
                icon: "＋",
              },
            ]
          : []),
      ].map((action) => (
        <Link
          key={action.href}
          href={action.href}
          className="group flex items-center justify-between gap-3 rounded-xl
            border border-white/10 bg-white/2 px-4 py-4
            text-sm font-medium text-gray-300
            transition-all duration-300 ease-out
            hover:border-[#C9AC8C]/40 hover:bg-[#C9AC8C]/6
            hover:text-[#C9AC8C] hover:shadow-[0_4px_20px_rgba(201,172,140,0.06)]
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9AC8C]"
        >
          <span className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg
              bg-[#C9AC8C]/10 text-lg text-[#C9AC8C]
              transition-all duration-300 group-hover:bg-[#C9AC8C]/20">
              {action.icon}
            </span>

            {action.label}
          </span>

          <span className="text-gray-600 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#C9AC8C]">
            →
          </span>
        </Link>
      ))}
    </div>
  </section>
</div>

  );
};
export default page;
