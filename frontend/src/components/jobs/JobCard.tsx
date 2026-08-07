import React from "react";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  Briefcase,
  Wallet,
  Calendar,
  Star,
} from "lucide-react";

import { Job } from "../../interfaces/job";

interface Props {
  job: Job;
}

export function JobCard({ job }: Props) {
  const navigate = useNavigate();

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300">

      {/* Top */}

      <div className="flex gap-4">

        <img
         src={
    job.company_logo
      ? `http://localhost:8080/uploads/company/${job.company_logo}`
      : `https://ui-avatars.com/api/?name=${encodeURIComponent(
          job.company_name
        )}&background=0f172a&color=ffffff`
  }
          alt={job.company_name}
          className="w-16 h-16 rounded-xl object-cover border"
        />

        <div className="flex-1">

          <div className="flex items-center gap-2 flex-wrap">

            <h2 className="text-xl font-bold text-slate-900">
              {job.title}
            </h2>

            {job.is_featured === "1" && (
              <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full text-xs flex items-center gap-1">
                <Star size={12} />
                Featured
              </span>
            )}

          </div>

          <p className="text-slate-500 mt-1">
            {job.company_name}
          </p>

          <span className="inline-block mt-2 text-xs bg-blue-50 text-primary px-3 py-1 rounded-full">
            {job.category_name}
          </span>

        </div>

      </div>

      {/* Details */}

      <div className="grid md:grid-cols-2 gap-3 mt-6 text-sm text-slate-600">

        <div className="flex items-center gap-2">
          <MapPin size={16} />
          {job.city}, {job.state}
        </div>

        <div className="flex items-center gap-2">
          <Wallet size={16} />
          ₹ {job.salary}
        </div>

        <div className="flex items-center gap-2">
          <Briefcase size={16} />
          {job.experience} Year
        </div>

        <div className="flex items-center gap-2">
          <Calendar size={16} />
          Last Date : {job.last_date}
        </div>

      </div>

      {/* Bottom */}

      <div className="flex flex-col md:flex-row justify-between items-center mt-8 gap-4">

        <div>

          <span className="font-medium text-slate-700">
            {job.job_type}
          </span>

        </div>

        <button
          onClick={() => navigate(`/jobs/${job.id}`)}
          className="bg-primary text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition"
        >
          View Details
        </button>

      </div>

    </div>
  );
}