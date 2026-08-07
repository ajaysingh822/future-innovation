import React, { useEffect, useState } from "react";
import { JobCard } from "./JobCard";
import { Job } from "../../interfaces/job";
import { getJobs } from "../../services/job.service";
import { JobFiltersData } from "../../interfaces/filter";

interface Props {
  filters: JobFiltersData;
}

export function JobList({ filters }: Props) {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchJobs();
  }, [filters]);

const fetchJobs = async () => {
  try {
    setLoading(true);

    const data = await getJobs(filters);

    setJobs(data);
    setError("");
  } catch (err) {
    console.error(err);
    setError("Unable to load jobs.");
  } finally {
    setLoading(false);
  }
};

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border p-10 text-center">
        <h2 className="text-2xl font-semibold">
          Loading Jobs...
        </h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-2xl border p-10 text-center">
        <h2 className="text-xl text-red-600">
          {error}
        </h2>
      </div>
    );
  }

  return (
    <>
      {/* Header */}

      <div className="flex flex-col md:flex-row justify-between items-center mb-6">

        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            All Jobs
          </h2>

          <p className="text-slate-500 mt-1">
            Showing {jobs.length} Jobs
          </p>
        </div>

        <select className="border border-slate-200 rounded-xl px-4 py-2 mt-4 md:mt-0">
          <option>Newest First</option>
          <option>Oldest First</option>
          <option>Salary High to Low</option>
          <option>Salary Low to High</option>
        </select>

      </div>

      {/* Job Cards */}

      <div className="space-y-6">
        {jobs.length === 0 ? (
          <div className="bg-white rounded-2xl border p-10 text-center">
            <h3 className="text-xl font-semibold">
              No Jobs Found
            </h3>

            <p className="text-slate-500 mt-2">
              Try changing the search or filters.
            </p>
          </div>
        ) : (
          jobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
            />
          ))
        )}
      </div>
    </>
  );
}