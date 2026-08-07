import React, { useEffect, useState } from "react";
import {
  Search,
  Briefcase,
  MapPin,
  Building2,
  RotateCcw,
} from "lucide-react";

import { getJobFilters } from "../../services/job.service";
import { JobFiltersData } from "../../interfaces/filter";

interface Props {
  filters: JobFiltersData;
  setFilters: React.Dispatch<React.SetStateAction<JobFiltersData>>;
}

interface Category {
  id: string;
  name: string;
}

export function JobFilters({
  filters,
  setFilters,
}: Props) {

  const [categories, setCategories] = useState<Category[]>([]);
  const [states, setStates] = useState<string[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [jobTypes, setJobTypes] = useState<string[]>([]);

  useEffect(() => {
    loadFilters();
  }, []);

  const loadFilters = async () => {
    try {
      const data = await getJobFilters();

      setCategories(data.categories || []);
      setStates(data.states || []);
      setCities(data.cities || []);
      setJobTypes(data.job_types || []);
    } catch (error) {
      console.error("Failed to load filters", error);
    }
  };

  const handleReset = () => {
    setFilters({
      search: "",
      category: "",
      state: "",
      city: "",
      type: "",
    });
  };

  return (
    <div className="sticky top-28 space-y-6">
              {/* ==========================
          SEARCH
      ========================== */}

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">

        <h3 className="text-lg font-semibold text-slate-900 mb-5">
          Search Jobs
        </h3>

        <div className="relative">

          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Job title or keyword..."
            value={filters.search}
            onChange={(e) =>
              setFilters({
                ...filters,
                search: e.target.value,
              })
            }
            className="w-full border border-slate-200 rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
          />

        </div>

      </div>

      {/* ==========================
          FILTERS
      ========================== */}

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">

        <h3 className="text-lg font-semibold text-slate-900 mb-6">
          Filters
        </h3>

        {/* Category */}

        <div className="mb-5">

          <label className="flex items-center gap-2 text-sm font-medium mb-2">

            <Briefcase size={16} />

            Category

          </label>

          <select
            value={filters.category}
            onChange={(e) =>
              setFilters({
                ...filters,
                category: e.target.value,
              })
            }
            className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
          >

            <option value="">
              All Categories
            </option>

            {categories.map((category) => (
              <option
                key={category.id}
                value={category.id}
              >
                {category.name}
              </option>
            ))}

          </select>

        </div>
                {/* State */}

        <div className="mb-5">

          <label className="flex items-center gap-2 text-sm font-medium mb-2">

            <MapPin size={16} />

            State

          </label>

          <select
            value={filters.state}
            onChange={(e) =>
              setFilters({
                ...filters,
                state: e.target.value,
              })
            }
            className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
          >

            <option value="">
              All States
            </option>

            {states.map((state) => (
              <option
                key={state}
                value={state}
              >
                {state}
              </option>
            ))}

          </select>

        </div>

        {/* City */}

        <div className="mb-5">

          <label className="flex items-center gap-2 text-sm font-medium mb-2">

            <Building2 size={16} />

            City

          </label>

          <select
            value={filters.city}
            onChange={(e) =>
              setFilters({
                ...filters,
                city: e.target.value,
              })
            }
            className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
          >

            <option value="">
              All Cities
            </option>

            {cities.map((city) => (
              <option
                key={city}
                value={city}
              >
                {city}
              </option>
            ))}

          </select>

        </div>
                {/* Job Type */}

        <div className="mb-6">

          <label className="flex items-center gap-2 text-sm font-medium mb-2">

            <Briefcase size={16} />

            Job Type

          </label>

          <select
            value={filters.type}
            onChange={(e) =>
              setFilters({
                ...filters,
                type: e.target.value,
              })
            }
            className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
          >

            <option value="">
              All Job Types
            </option>

            {jobTypes.map((type) => (
              <option
                key={type}
                value={type}
              >
                {type}
              </option>
            ))}

          </select>

        </div>

        {/* Buttons */}

        <div className="space-y-3">


          <button
            type="button"
            onClick={handleReset}
            className="w-full border border-slate-200 py-3 rounded-xl font-medium hover:bg-slate-100 transition flex justify-center items-center gap-2"
          >

            <RotateCcw size={18} />

            Reset Filters

          </button>

        </div>

      </div>
          </div>
  );
}