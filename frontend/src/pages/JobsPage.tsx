import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Search } from "lucide-react";
import { JobFilters } from "../components/jobs/JobFilters";
import { JobList } from "../components/jobs/JobList";
import { JobFiltersData } from "../interfaces/filter";

export default function JobsPage() {
  const [filters, setFilters] = useState<JobFiltersData>({
    search: "",
    category: "",
    state: "",
    city: "",
    type: "",
  });

  return (
    <main className="min-h-screen bg-[#081B33]">

      {/* Background Glow */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-[#2563EB]/10 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#60A5FA]/10 blur-3xl" />
      </div>

      {/* ===========================
          PAGE HEADER
      =========================== */}

      <section className="border-b border-white/10 bg-transparent">

        <div className="container mx-auto px-4 md:px-6 py-16">

          <div className="mb-3 flex items-center gap-2 text-sm text-white/60">

            <Link
              to="/"
              className="transition hover:text-[#60A5FA]"
            >
              Home
            </Link>

            <ChevronRight size={16} />

            <span className="font-medium text-white">
              Jobs
            </span>

          </div>

          <h1 className="text-4xl font-bold text-white md:text-5xl">
            Find Your Dream Job
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">
            Browse the latest job openings across different industries.
            Search by keyword, category, location and apply directly through
            WhatsApp.
          </p>

        </div>

      </section>

      {/* ===========================
            SEARCH BAR
      =========================== */}

      <section className="-mt-6 relative z-10">

        <div className="container mx-auto px-4 md:px-6">

          <div className="rounded-2xl border border-white/10 bg-white p-4 shadow-[0_20px_60px_rgba(2,6,23,0.25)]">

            <div className="flex items-center gap-3">

              <Search
                size={20}
                className="text-slate-400"
              />

              <input
                type="text"
                placeholder="Search jobs by title, company or keyword..."
                value={filters.search}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    search: e.target.value,
                  })
                }
                className="flex-1 bg-transparent text-slate-700 outline-none"
              />

              <button className="rounded-xl bg-[#2563EB] px-8 py-3 font-medium text-white transition-all hover:bg-[#1D4ED8] hover:shadow-lg">
                Search
              </button>

            </div>

          </div>

        </div>

      </section>
            {/* ===========================
          CONTENT
      =========================== */}

      <section className="py-14">

        <div className="container mx-auto px-4 md:px-6">

          <div className="grid gap-8 lg:grid-cols-12">

            {/* Sidebar */}
            <div className="lg:col-span-3">

              <div className="rounded-2xl border border-white/10 bg-white p-5 shadow-[0_20px_60px_rgba(2,6,23,0.25)]">
                <JobFilters
                  filters={filters}
                  setFilters={setFilters}
                />
              </div>

            </div>

            {/* Job List */}
            <div className="lg:col-span-9">

              <div className="rounded-2xl border border-white/10 bg-white p-5 shadow-[0_20px_60px_rgba(2,6,23,0.25)]">
                <JobList
                  filters={filters}
                />
              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}