
import React from "react";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  Zap,
  Users,
  Compass,
  Lock,
  Clock,
  UserPlus,
  Upload,
  Briefcase,
  Award,
} from "lucide-react";

const features = [
  {
    icon: BadgeCheck,
    title: "Verified companies",
    desc: "Every employer is vetted before a role goes live.",
  },
  {
    icon: Zap,
    title: "Fast hiring",
    desc: "Shortlists in days, not weeks — matched by real people.",
  },
  {
    icon: Users,
    title: "Expert HR team",
    desc: "Recruiters who know your industry inside out.",
  },
  {
    icon: Compass,
    title: "Career guidance",
    desc: "Resume reviews and interview prep, at no cost.",
  },
  {
    icon: Lock,
    title: "Secure recruitment",
    desc: "Your data stays private and handled to standard.",
  },
  {
    icon: Clock,
    title: "24/7 support",
    desc: "A team on call whenever you need answers.",
  },
];

const steps = [
  {
    id: 1,
    icon: UserPlus,
    title: "Register",
    desc: "Create your account in minutes.",
  },
  {
    id: 2,
    icon: Upload,
    title: "Upload Resume",
    desc: "Showcase your skills and experience.",
  },
  {
    id: 3,
    icon: Briefcase,
    title: "Apply",
    desc: "Find and apply to roles that fit.",
  },
  {
    id: 4,
    icon: Award,
    title: "Get Hired",
    desc: "Ace the interview and start work.",
  },
];

export function Features() {
  return (
    <section className="relative overflow-hidden bg-[#081B33] py-24">
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-[#2563EB]/10 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#60A5FA]/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-6">
        {/* Heading */}
        <div className="mb-14 max-w-3xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[#60A5FA]" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
              Why Future Innovation Training & Placement Services
            </span>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-bold tracking-tight text-white md:text-4xl"
          >
            Built around how hiring really works.
          </motion.h2>
        </div>

        {/* Feature Cards */}
        <div className="mb-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: (index % 3) * 0.08,
              }}
              className="group rounded-[24px] border border-slate-200 bg-white p-8 shadow-[0_12px_35px_rgba(2,6,23,0.08)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(2,6,23,0.18)]"
            >
              <feature.icon
                className="mb-4 text-[#2563EB] transition-transform duration-300 group-hover:scale-110"
                size={22}
                strokeWidth={1.75}
              />

              <h3 className="mb-2 text-lg font-semibold text-[#0F172A]">
                {feature.title}
              </h3>

              <p className="text-sm leading-7 text-[#64748B]">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
                {/* How it Works */}
        <div className="mb-14 max-w-3xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[#60A5FA]" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
              How it works
            </span>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-bold tracking-tight text-white md:text-4xl"
          >
            Four steps to your next role.
          </motion.h2>
        </div>

        <div className="relative">
          <div className="absolute left-0 top-6 hidden h-px w-full bg-white/20 md:block">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
              className="h-full bg-[#60A5FA]"
            />
          </div>

          <div className="relative z-10 grid gap-8 md:grid-cols-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.12,
                }}
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white text-[#2563EB] shadow-md transition-all duration-300 hover:scale-110">
                  <step.icon size={20} strokeWidth={1.75} />
                </div>

                <div className="mb-2 flex items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.25em] text-white/50 tabular-nums">
                    0{step.id}
                  </span>

                  <h3 className="font-semibold text-white">
                    {step.title}
                  </h3>
                </div>

                <p className="text-sm leading-7 text-white/70">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}