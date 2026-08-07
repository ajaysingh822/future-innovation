import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, PhoneCall, BriefcaseBusiness, Sparkles, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#081B33] pt-28 pb-24 text-white md:pt-36"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(96,165,250,0.22),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(37,99,235,0.22),_transparent_35%)]" />
      <div className="absolute inset-0 -z-10 bg-grid-soft opacity-40" />
      <div className="absolute -left-16 top-24 -z-10 h-72 w-72 rounded-full bg-[#60A5FA]/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 -z-10 h-80 w-80 rounded-full bg-[#2563EB]/20 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md">
              {/* <Sparkles size={16} className="text-[#F4B400]" /> */}
              <span className="text-sm font-medium text-slate-100">
                Trusted Recruitment Partner in Central India
              </span>
            </div>

            <h1 className="mb-6 max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              Find the Right Job.
              <br />
              Hire the <span className="text-[#60A5FA]">Right Talent.</span>
            </h1>

            <p className="mb-10 max-w-2xl text-lg leading-8 text-slate-300">
              Future Innovation Training & Placement Services connects talented professionals with trusted employers across multiple industries. We make recruitment simple, fast, and reliable.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                to="/jobs"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#2563EB] px-8 py-4 font-semibold text-white shadow-[0_12px_24px_rgba(37,99,235,0.25)] transition hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
              >
                Explore Jobs
                <ArrowRight size={20} />
              </Link>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                Contact Us
                <PhoneCall size={20} />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-sm text-slate-200">
                <BriefcaseBusiness size={16} className="text-[#F4B400]" />
                Premium Job Matching
              </div>
              <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-sm text-slate-200">
                <ShieldCheck size={16} className="text-[#F4B400]" />
                Verified Employers
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-[#60A5FA]/25 blur-3xl" />
            <div className="relative overflow-hidden rounded-[28px] border border-white/15 bg-white/10 p-3 shadow-premium backdrop-blur-xl">
              <img
                src="/images/job.jpeg"
                alt="Recruitment"
                className="h-[300px] w-full rounded-[22px] object-cover md:h-[380px] lg:h-[450px]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}