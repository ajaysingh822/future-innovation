import React from "react";
import { motion } from "framer-motion";
import {
  Users,
  BookOpen,
  ShieldCheck,
  CalendarDays,
} from "lucide-react";

const services = [
  {
    id: 1,
    icon: Users,
    title: "Job Placement",
    desc: "We connect job seekers with trusted companies across different industries and help them find suitable employment opportunities.",
  },
  {
    id: 2,
    icon: BookOpen,
    title: "Free Training",
    desc: "We provide free interview preparation, personality development and basic job training to help candidates become job-ready.",
  },
  {
    id: 3,
    icon: ShieldCheck,
    title: "Affordable Registration",
    desc: "Only a small one-time registration fee is required. No placement fee is charged after getting a job.",
  },
  {
    id: 4,
    icon: CalendarDays,
    title: "Career Support",
    desc: "If a candidate is not placed immediately, we continue providing job opportunities and support until a suitable placement is found.",
  },
];

export function Services() {
  return (
    <section className="relative overflow-hidden bg-[#081B33] py-24">
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-[#2563EB]/10 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#60A5FA]/10 blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Heading */}
        <div className="mb-14 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#60A5FA]" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              Our Services
            </span>
            <span className="h-px w-8 bg-[#60A5FA]" />
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-bold tracking-tight text-white md:text-4xl"
          >
            Helping you build a stronger,
            <br />
            more confident career.
          </motion.h2>
        </div>

        {/* Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: index * 0.08,
              }}
              className="group rounded-[24px] border border-slate-200 bg-white p-8 shadow-[0_12px_35px_rgba(2,6,23,0.08)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(2,6,23,0.18)]"
            >
              <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-[#2563EB] transition-all duration-300 group-hover:border-[#2563EB] group-hover:bg-[#EFF6FF] group-hover:scale-110">
                <service.icon size={24} strokeWidth={1.8} />
              </span>

              <h3 className="mb-3 text-xl font-semibold text-[#0F172A]">
                {service.title}
              </h3>

              <p className="text-sm leading-7 text-[#64748B]">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}