import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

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


export function JobDetails() {
    

  const { id } = useParams();

  const [job, setJob] = useState<Job | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");
  const [applying, setApplying] = useState(false);
  const [applicationMessage, setApplicationMessage] = useState("");
  const [applicationError, setApplicationError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!job) return;

    try {
      setApplying(true);
      setApplicationError("");
      const response = await fetch(`/api/applications`, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          job_id: job.id,
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: form.message,
        }),
      });

      const data = await response.json();

      if (!data.status) {
        setApplicationError(data.message || "Unable to submit application.");
      } else {
        setApplicationMessage("Application sent successfully. Admin will review it.");
        setForm({ name: "", email: "", phone: "", message: "" });
      }
    } catch (error) {
      setApplicationError("Unable to submit application.");
    } finally {
      setApplying(false);
    }
  };

  useEffect(() => {

    const fetchJob = async () => {

      try {

        const response = await fetch(
          `http://localhost:8080/api/jobs/${id}`
        );

        const data = await response.json();

        if (data.status) {

          setJob(data.job);

        } else {

          setError("Job not found.");

        }

      } catch (err) {

        setError("Unable to load job.");

      } finally {

        setLoading(false);

      }

    };

    fetchJob();

  }, [id]);

  if (loading) {

    return (

      <div className="py-24 text-center">

        <h2 className="text-3xl font-bold">

          Loading...

        </h2>

      </div>

    );

  }

  if (error) {

    return (

      <div className="py-24 text-center">

        <h2 className="text-red-600 text-2xl">

          {error}

        </h2>

      </div>

    );

  }

  if (!job) return null;

  return (

 <section className="relative min-h-screen overflow-hidden bg-[#081B33] py-16">

  {/* Background Glow */}
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-[#2563EB]/10 blur-3xl" />
    <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#60A5FA]/10 blur-3xl" />
  </div>

  <div className="relative z-10 container mx-auto px-4">

    <Link
      to="/"
      className="mb-8 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-5 py-3 text-white transition hover:bg-white/20"
    >
      ← Back to Jobs
    </Link>

    <div className="overflow-hidden rounded-[32px] border border-white/10 bg-white shadow-[0_25px_70px_rgba(0,0,0,.35)]">

      <div className="grid lg:grid-cols-2">

        {/* ================= IMAGE ================= */}

        <div className="flex items-center justify-center bg-[#F8FAFC] p-8">

          <div className="flex h-full min-h-[550px] w-full items-center justify-center rounded-3xl border border-slate-200 bg-white p-6">

            <img
              src={
                job.company_logo
                  ? `http://localhost:8080/uploads/company/${job.company_logo}`
                  : `https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1600`
              }
              alt={job.company_name}
              className="max-h-[520px] w-full object-contain"
            />

          </div>

        </div>

        {/* ================= DETAILS ================= */}

        <div className="flex flex-col justify-center p-8 lg:p-12">

          <span className="inline-flex w-fit rounded-full bg-[#EFF6FF] px-5 py-2 text-sm font-semibold text-[#2563EB]">
             Hiring Now
          </span>

          <h1 className="mt-6 text-4xl font-black leading-tight text-[#0F172A] lg:text-5xl">
            {job.title}
          </h1>

          <p className="mt-3 text-xl font-medium text-[#64748B]">
            {job.company_name}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">

            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
              <p className="text-xs uppercase tracking-wider text-[#64748B]">
                Salary
              </p>
              <h3 className="mt-2 text-2xl font-bold text-[#0F172A]">
                ₹ {job.salary}
              </h3>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
              <p className="text-xs uppercase tracking-wider text-[#64748B]">
                Experience
              </p>
              <h3 className="mt-2 text-2xl font-bold text-[#0F172A]">
                {job.experience} Year
              </h3>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
              <p className="text-xs uppercase tracking-wider text-[#64748B]">
                Location
              </p>
              <h3 className="mt-2 text-lg font-bold text-[#0F172A]">
                {job.city}, {job.state}
              </h3>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
              <p className="text-xs uppercase tracking-wider text-[#64748B]">
                Category
              </p>
              <h3 className="mt-2 text-lg font-bold text-[#0F172A]">
                {job.category_name}
              </h3>
            </div>

          </div>

          <div className="mt-10 flex flex-wrap gap-4">

            <button
              className="rounded-2xl bg-[#2563EB] px-8 py-4 font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#1D4ED8]"
              onClick={() =>
                document
                  .getElementById("apply-form")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Apply Now
            </button>

            <Link
              to="/"
              className="rounded-2xl border border-slate-200 px-8 py-4 font-semibold text-[#0F172A] transition hover:bg-slate-100"
            >
              Back
            </Link>

          </div>

        </div>

      </div>

    </div>

    {/* ================= JOB INFORMATION ================= */}

    <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
        <p className="text-sm font-medium uppercase tracking-wider text-[#64748B]">
          Category
        </p>
        <h3 className="mt-3 text-xl font-bold text-[#0F172A]">
          {job.category_name}
        </h3>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
        <p className="text-sm font-medium uppercase tracking-wider text-[#64748B]">
          Job Type
        </p>
        <h3 className="mt-3 text-xl font-bold text-[#0F172A]">
          {job.job_type}
        </h3>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
        <p className="text-sm font-medium uppercase tracking-wider text-[#64748B]">
          Qualification
        </p>
        <h3 className="mt-3 text-xl font-bold text-[#0F172A]">
          {job.qualification}
        </h3>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
        <p className="text-sm font-medium uppercase tracking-wider text-[#64748B]">
          Vacancy
        </p>
        <h3 className="mt-3 text-xl font-bold text-[#0F172A]">
          {job.vacancy}
        </h3>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
        <p className="text-sm font-medium uppercase tracking-wider text-[#64748B]">
          Salary
        </p>
        <h3 className="mt-3 text-xl font-bold text-[#2563EB]">
          ₹ {job.salary}
        </h3>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
        <p className="text-sm font-medium uppercase tracking-wider text-[#64748B]">
          Experience
        </p>
        <h3 className="mt-3 text-xl font-bold text-[#0F172A]">
          {job.experience} Year
        </h3>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
        <p className="text-sm font-medium uppercase tracking-wider text-[#64748B]">
          Location
        </p>
        <h3 className="mt-3 text-lg font-bold text-[#0F172A]">
          {job.city}, {job.state}
        </h3>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
        <p className="text-sm font-medium uppercase tracking-wider text-[#64748B]">
          Last Date
        </p>
        <h3 className="mt-3 text-lg font-bold text-[#DC2626]">
          {job.last_date}
        </h3>
      </div>

    </div>

        {/* ================= DESCRIPTION & SKILLS ================= */}

    <div className="mt-14 grid gap-8 xl:grid-cols-2">

      {/* Job Description */}

      <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-[0_20px_60px_rgba(2,6,23,0.08)]">

        <div className="mb-6 flex items-center gap-3">
          <div className="h-10 w-1 rounded-full bg-[#2563EB]" />
          <h2 className="text-3xl font-bold text-[#0F172A]">
            Job Description
          </h2>
        </div>

        <div className="rounded-2xl bg-[#F8FAFC] p-6">

          <p className="whitespace-pre-line leading-9 text-[#475569]">
            {job.description}
          </p>

        </div>

      </div>

      {/* Required Skills */}

      <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-[0_20px_60px_rgba(2,6,23,0.08)]">

        <div className="mb-6 flex items-center gap-3">
          <div className="h-10 w-1 rounded-full bg-[#2563EB]" />
          <h2 className="text-3xl font-bold text-[#0F172A]">
            Required Skills
          </h2>
        </div>

        <div className="rounded-2xl bg-[#F8FAFC] p-6">

          <p className="whitespace-pre-line leading-9 text-[#475569]">
            {job.skills}
          </p>

        </div>

      </div>

    </div>

    {/* ================= END DESCRIPTION ================= */}

    {/* PART 4 : Apply Form Starts Here */}
        {/* ================= APPLY FORM ================= */}

    <div className="mt-16" id="apply-form">

      <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-[0_20px_60px_rgba(2,6,23,0.08)]">

        <div className="mb-8">
          <span className="inline-flex rounded-full bg-[#EFF6FF] px-4 py-2 text-sm font-semibold text-[#2563EB]">
            Apply Now
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#0F172A]">
            Apply for this Job
          </h2>

          <p className="mt-2 text-[#64748B]">
            Fill in your details below and submit your application.
          </p>
        </div>

        {applicationMessage && (
          <div className="mb-6 rounded-2xl border border-green-200 bg-green-50 p-4 text-green-700">
            {applicationMessage}
          </div>
        )}

        {applicationError && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-700">
            {applicationError}
          </div>
        )}

        <form
          onSubmit={handleApply}
          className="grid gap-5 md:grid-cols-2"
        >
          <input
            name="name"
            value={form.name}
            onChange={handleInputChange}
            required
            placeholder="Full Name"
            className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 outline-none transition-all focus:border-[#2563EB] focus:ring-2 focus:ring-[#BFDBFE]"
          />

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleInputChange}
            required
            placeholder="Email Address"
            className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 outline-none transition-all focus:border-[#2563EB] focus:ring-2 focus:ring-[#BFDBFE]"
          />

          <input
            name="phone"
            value={form.phone}
            onChange={handleInputChange}
            required
            placeholder="Phone Number"
            className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 outline-none transition-all focus:border-[#2563EB] focus:ring-2 focus:ring-[#BFDBFE]"
          />

          <input
            value={job.title}
            disabled
            className="rounded-2xl border border-slate-200 bg-slate-100 p-4 font-medium text-slate-600"
          />

          <textarea
            name="message"
            value={form.message}
            onChange={handleInputChange}
            rows={5}
            required
            placeholder="Write your message..."
            className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 outline-none transition-all focus:border-[#2563EB] focus:ring-2 focus:ring-[#BFDBFE] md:col-span-2"
          />

          <button
            type="submit"
            disabled={applying}
            className="md:col-span-2 rounded-2xl bg-[#2563EB] px-8 py-4 text-lg font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#1D4ED8] hover:shadow-[0_15px_35px_rgba(37,99,235,0.35)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {applying ? "Submitting..." : "Submit Application"}
          </button>
        </form>

      </div>

      <div className="mt-8 flex justify-center">
        <Link
          to="/jobs"
          className="rounded-2xl border border-white/20 bg-white px-8 py-4 font-semibold text-[#0F172A] shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          ← Back to All Jobs
        </Link>
      </div>

    </div>

  </div>
</section>

     


  );

}