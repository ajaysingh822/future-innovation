import React from "react";
import { motion } from "framer-motion";

const companies = [
  "Work From Home",
  "Full Time",
  "Part Time",
  "Internship",
  "Contract Job",
  "Data Entry",
  "Sales Executive",
  "HR Executive",
  "Security Guard",
  "Office Assistant",
  "Computer Operator",
  "Back Office",
  "Telecaller",
  "Customer Support",
  "Accountant",
  "Receptionist",
  "Delivery Executive",
  "Driver",
  "Warehouse Staff",
  "Helper",
  "Electrician",
  "Technician",
  "Marketing Executive",
  "Business Development",
  "Field Executive",
  "Digital Marketing",
  "Machine Operator",
  "BPO",
  "Outsourcing Jobs",
  "Finance",
  "Microfinance",
  "Pharma Jobs",
  "MNC Companies",
  "Software Companies",
  "Supervisor",
  "Production Engineer",
  "Welder",
  "Turner",
  "Housekeeping",
  "IT / ITES",
  "Industries",
  "Parcel Scanning",
  "Loading Unloading",
  "AC Technician",
  "Salesman",
  "Sales Girl",
  "Graphic Designer",
  "Hotel Staff",
  "Hospital Staff",
  "Education Department",
  "Fashion Designer",
  "Banking",
];

export function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-[#081B33] py-24">
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-[#2563EB]/10 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#60A5FA]/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#60A5FA]" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
              Future Innovation Training & Placement Services
            </span>
            <span className="h-px w-8 bg-[#60A5FA]" />
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-bold tracking-tight text-white md:text-4xl"
          >
            Your trusted career partner.
          </motion.h2>

          <p className="mt-6 text-lg leading-8 text-white/70">
            We connect talented candidates with trusted companies across
            different industries. Explore the latest opportunities and build
            your career with confidence.
          </p>
        </div>

        <div className="mb-20 grid gap-6 md:grid-cols-3">
          <motion.div
            whileHover={{ y: -8 }}
            className="group rounded-[24px] border border-slate-200 bg-white p-8 text-center shadow-[0_12px_35px_rgba(2,6,23,0.08)] transition-all duration-300 hover:shadow-[0_20px_50px_rgba(2,6,23,0.18)]"
          >
            <h3 className="mb-3 text-xl font-semibold text-[#0F172A]">
              Verified Jobs
            </h3>

            <p className="leading-7 text-[#64748B]">
              Browse genuine job opportunities from trusted employers across
              multiple industries.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -8 }}
            className="group rounded-[24px] border border-slate-200 bg-white p-8 text-center shadow-[0_12px_35px_rgba(2,6,23,0.08)] transition-all duration-300 hover:shadow-[0_20px_50px_rgba(2,6,23,0.18)]"
          >
            <h3 className="mb-3 text-xl font-semibold text-[#0F172A]">
              Easy Application
            </h3>

            <p className="leading-7 text-[#64748B]">
              Apply for your preferred job quickly through a simple and smooth
              application process.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -8 }}
            className="group rounded-[24px] border border-slate-200 bg-white p-8 text-center shadow-[0_12px_35px_rgba(2,6,23,0.08)] transition-all duration-300 hover:shadow-[0_20px_50px_rgba(2,6,23,0.18)]"
          >
            <h3 className="mb-3 text-xl font-semibold text-[#0F172A]">
              Career Support
            </h3>

            <p className="leading-7 text-[#64748B]">
              Get career guidance and placement assistance to help you achieve
              your professional goals.
            </p>
          </motion.div>
        </div>
       
      </div>
               {/* Moving Job Categories */}
        <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-[#0F172A] py-10 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
          <div className="absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-[#0F172A] to-transparent" />
          <div className="absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-[#0F172A] to-transparent" />

          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 80,
            }}
            className="flex w-max whitespace-nowrap gap-6 sm:gap-10"
          >
            {[...companies, ...companies].map((company, index) => (
              <span
                key={index}
                className="rounded-full border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-[#60A5FA] hover:bg-[#2563EB]/20 hover:text-white sm:text-base"
              >
                {company}
              </span>
            ))}
          </motion.div>
        </div>
    </section>
  );
}