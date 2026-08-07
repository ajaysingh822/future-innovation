import { motion } from "framer-motion";

const companies = [
  "Amazon",
  "Flipkart",
  "TaskUs",
  "Cognizant",
  "FIS",
  "Blinkit",
  "Zomato",
  "Swiggy",
  "Zepto",
  "Jio",
  "Fitelo",
  "EasyJet",
  "Concentrix",
  "Teleperformance",
  "Myntra",
  "Computer Operator",
  "Accountant",
  "Out Sourcing Jobs",
  "BPO Sector",
  "Work From Home",
  "Data Entry Operator",
  "Banking",
  "Finance",
  "Microfinance",
  "Sales Marketing",
  "Pharma Jobs",
  "Security Guards",
  "MNC Companies",
  "Software Companies",
  "HR",
  "Delivery",
  "Supervisor",
  "Tele Caller",
  "Machine Operator",
  "Production Engineer",
  "Welders & Turner",
  "House Keeping Jobs",
  "IT / ITES",
  "Industries",
  "Parcel Scanning Sorting",
  "Loading Unloading",
  "Electrical A/C Technician",
  "Sales-Man & Girl",
  "Driver",
  "Graphic Designer",
  "Office Staff",
  "Hotel Staff",
  "Hospital Staff",
  "Education Department",
  "Fashion Designer",
];

export function Stats() {
  return (
    <section className="overflow-hidden border-y border-slate-200 bg-[#081B33] py-8 sm:py-10">
      <div className="mb-5 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-300">
          Global Reach • Trusted Network
        </p>
      </div>

      <motion.div
        className="mb-4 flex w-max whitespace-nowrap gap-6 sm:gap-10"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 90 }}
      >
        {[...companies, ...companies].map((company, index) => (
          <span
            key={index}
            className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur sm:text-base"
          >
            {company}
          </span>
        ))}
      </motion.div>

      <motion.div
        className="flex w-max whitespace-nowrap gap-6 sm:gap-10"
        animate={{ x: ["-50%", "0%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 90 }}
      >
        {[...companies, ...companies].map((company, index) => (
          <span
            key={index}
            className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur sm:text-base"
          >
            {company}
          </span>
        ))}
      </motion.div>
    </section>
  );
}