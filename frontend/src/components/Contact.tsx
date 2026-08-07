import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    education: "",
    experience: "",
    field: "",
    city: "",
    salary: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const sendWhatsApp = () => {
    const text = `*New Job Enquiry*

👤 Name: ${form.name}

🎂 Age: ${form.age}

🚻 Gender: ${form.gender}

🎓 Education: ${form.education}

💼 Experience: ${form.experience}

🛠 Preferred Field: ${form.field}

📍 City: ${form.city}

💰 Expected Salary: ${form.salary}

📝 Message:
${form.message}`;

    window.open(
      `https://wa.me/917974065468?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#081B33] py-24"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-[#2563EB]/10 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#60A5FA]/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl rounded-[30px] border border-white/10 bg-white p-6 shadow-[0_20px_60px_rgba(2,6,23,0.25)] sm:p-10 lg:p-14">
        <div className="mb-10 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#60A5FA]" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#2563EB]">
              Enquire Now
            </span>
            <span className="h-px w-8 bg-[#60A5FA]" />
          </div>

          <h2 className="text-3xl font-bold text-[#0F172A] md:text-4xl">
            Contact for Job Enquiry
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-[#64748B]">
            Share your profile and we will help connect you with the right
            opportunities.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <input
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 text-slate-700 outline-none transition-all focus:border-[#2563EB] focus:ring-2 focus:ring-[#BFDBFE]"
          />

          <input
            type="number"
            name="age"
            placeholder="Age"
            onChange={handleChange}
            className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 text-slate-700 outline-none transition-all focus:border-[#2563EB] focus:ring-2 focus:ring-[#BFDBFE]"
          />

          <select
            name="gender"
            onChange={handleChange}
            className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 text-slate-700 outline-none transition-all focus:border-[#2563EB] focus:ring-2 focus:ring-[#BFDBFE]"
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <input
            name="education"
            placeholder="Education"
            onChange={handleChange}
            className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 text-slate-700 outline-none transition-all focus:border-[#2563EB] focus:ring-2 focus:ring-[#BFDBFE]"
          />
                    <select
            name="experience"
            onChange={handleChange}
            className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 text-slate-700 outline-none transition-all focus:border-[#2563EB] focus:ring-2 focus:ring-[#BFDBFE]"
          >
            <option value="">Experience</option>
            <option>Fresher</option>
            <option>1-2 Years</option>
            <option>3-5 Years</option>
            <option>5+ Years</option>
          </select>

          <input
            type="text"
            name="field"
            placeholder="Preferred Job / Field"
            onChange={handleChange}
            className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 text-slate-700 outline-none transition-all focus:border-[#2563EB] focus:ring-2 focus:ring-[#BFDBFE]"
          />

          <input
            name="city"
            placeholder="Current City"
            onChange={handleChange}
            className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 text-slate-700 outline-none transition-all focus:border-[#2563EB] focus:ring-2 focus:ring-[#BFDBFE]"
          />

          <input
            name="salary"
            placeholder="Expected Salary"
            onChange={handleChange}
            className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 text-slate-700 outline-none transition-all focus:border-[#2563EB] focus:ring-2 focus:ring-[#BFDBFE]"
          />
        </div>

        <textarea
          rows={5}
          name="message"
          placeholder="Additional Information"
          onChange={handleChange}
          className="mt-5 w-full rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 text-slate-700 outline-none transition-all focus:border-[#2563EB] focus:ring-2 focus:ring-[#BFDBFE]"
        />

        <button
          onClick={sendWhatsApp}
          className="mt-6 w-full rounded-2xl bg-[#2563EB] px-6 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#1D4ED8] hover:shadow-[0_12px_30px_rgba(37,99,235,0.35)]"
        >
          Submit on WhatsApp
        </button>
      </div>
    </section>
  );
}