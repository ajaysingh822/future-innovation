import { Job } from "../interfaces/job";
import { JobFiltersData } from "../interfaces/filter";
const API_URL = "http://localhost:8080/api";

// ===========================
// Get All Jobs
// ===========================
export async function getJobs(filters?: JobFiltersData): Promise<Job[]> {
  const params = new URLSearchParams();

  if (filters) {
    if (filters.search) params.append("search", filters.search);
    if (filters.category) params.append("category", filters.category);
    if (filters.state) params.append("state", filters.state);
    if (filters.city) params.append("city", filters.city);
    if (filters.type) params.append("type", filters.type);
  }

  const response = await fetch(
    `http://localhost:8080/api/jobs?${params.toString()}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch jobs");
  }

  const data = await response.json();

  return data.jobs || [];
}
// ===========================
// Get Single Job
// ===========================
export async function getJob(id: string) {
  const response = await fetch(`${API_URL}/jobs/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch job");
  }

  return await response.json();
}

// ===========================
// Apply to Job
// ===========================
export async function applyToJob(application: {
  job_id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
}) {
  const response = await fetch(`${API_URL}/applications`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams(application),
  });

  if (!response.ok) {
    throw new Error("Failed to submit application");
  }

  return await response.json();
}

// ===========================
// Get Filters
// ===========================
export async function getJobFilters() {
  const response = await fetch(`${API_URL}/job-filters`);

  if (!response.ok) {
    throw new Error("Failed to fetch filters");
  }

  return await response.json();
}