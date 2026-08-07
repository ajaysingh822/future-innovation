import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MapPin,
  Briefcase,
  Wallet,
  ArrowUpRight,
} from "lucide-react";

interface Job {
  id: string;
  category_id: string;
  category_name: string; 

  title: string;
  company_name: string;

  state: string;
  city: string;
  location: string;

  salary: string;
  experience: string;
  qualification: string;

  job_type: string;
  vacancy: string;

  description: string;
  skills: string;

  company_logo: string | null;

  last_date: string;

  is_featured: string;
  status: string;

  created_at: string;
  updated_at: string;
}

export function Jobs() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchJobs = async () => {
      try {
      const response = await fetch("http://localhost:8080/api/jobs");

        if (!response.ok) {
          throw new Error("Failed to fetch jobs");
        }

        const data = await response.json();

setJobs(data.jobs || []);
      } catch (err) {
        setError("Unable to load jobs.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  if (loading) {
    return (
      <section className="bg-[#081B33] py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white">
            Loading Jobs...
          </h2>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="bg-[#081B33] py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-semibold text-white">
            {error}
          </h2>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden bg-[#081B33] py-24">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-[#60A5FA]/10 blur-[140px]" />
        <div className="absolute right-0 top-0 h-[550px] w-[550px] rounded-full bg-[#2563EB]/10 blur-[160px]" />
        <div className="absolute bottom-0 left-1/2 h-[350px] w-[350px] -translate-x-1/2 rounded-full bg-[#60A5FA]/10 blur-[130px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#60A5FA]" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                Latest Openings
              </span>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-bold tracking-tight text-white md:text-4xl"
            >
              Fresh Roles, Updated Daily
            </motion.h2>
          </div>

          <a
            href="/jobs"
            className="inline-flex items-center gap-2 font-medium text-white/80 transition-colors hover:text-[#60A5FA]"
          >
            View All Jobs
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white divide-y divide-[#E2E8F0]">
          {jobs.length === 0 ? (
            <div className="py-16 text-center">
              <h3 className="text-2xl font-semibold text-[#081B33]">
                No Jobs Found
              </h3>
            </div>
          ) : (
            jobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="group flex flex-col gap-4 p-5 transition-colors hover:bg-[#F8FAFC] sm:flex-row sm:items-center"
              >
                <img
                  src={
                    job.company_logo
                      ? `http://localhost:8080/uploads/company/${job.company_logo}`
                      : `https://ui-avatars.com/api/?name=${encodeURIComponent(job.company_name)}&background=0f172a&color=ffffff&bold=true`
                  }
                  alt={job.company_name}
                  className="h-12 w-12 shrink-0 rounded-xl border border-[#E2E8F0] object-cover"
                />

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-semibold text-[#081B33] transition-colors group-hover:text-[#2563EB]">
                      {job.title}
                    </h3>

                    <span className="rounded-full border border-[#E2E8F0] px-2 py-1 text-xs font-medium text-[#64748B]">
                      {job.job_type}
                    </span>

                    {job.is_featured === "1" && (
                      <span className="rounded-full bg-[#EFF6FF] px-2 py-1 text-xs font-medium text-[#2563EB]">
                        Featured
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-sm text-[#64748B]">{job.company_name}</p>
                  <p className="mt-1 text-xs text-[#64748B]">Category : {job.category_name}</p>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#64748B] sm:justify-end">
                  <span className="inline-flex items-center gap-2">
                    <MapPin size={16} className="text-[#2563EB]" />
                    {job.city}, {job.state}
                  </span>

                  <span className="inline-flex items-center gap-2">
                    <Wallet size={16} className="text-[#2563EB]" />
                    ₹ {job.salary}
                  </span>

                  <span className="inline-flex items-center gap-2">
                    <Briefcase size={16} className="text-[#2563EB]" />
                    {job.experience} Year
                  </span>
                </div>

                <div className="flex items-center gap-3 sm:border-l sm:border-[#E2E8F0] sm:pl-6">
                  <span className="hidden whitespace-nowrap text-xs text-[#64748B] lg:block">
                    Last Date
                    <br />
                    {job.last_date}
                  </span>

                  <button
                    onClick={() => navigate(`/jobs/${job.id}`)}
                    className="rounded-lg border border-[#E2E8F0] px-4 py-2 font-medium text-[#2563EB] transition-all hover:border-[#2563EB] hover:bg-[#EFF6FF]"
                  >
                    View Details
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </section>
  );

}