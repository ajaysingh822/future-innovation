import React from "react";
import { Link } from "react-router-dom";
import {
  ChevronRight,
  ShieldCheck,
  FileText,
  CheckCircle2,
} from "lucide-react";

export default function TermsConditions() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#081B33] via-[#0F2747] to-[#F8FAFC]">

      {/* ===========================
          HERO SECTION
      =========================== */}

      <section className="relative overflow-hidden pt-32 pb-20">

        <div className="absolute inset-0">
          <div className="absolute -top-40 left-0 h-96 w-96 rounded-full bg-blue-500/20 blur-[140px]" />
          <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-cyan-400/20 blur-[140px]" />
        </div>

        <div className="relative container mx-auto px-4 md:px-6">

          {/* Breadcrumb */}

          <div className="mb-6 flex items-center gap-2 text-sm text-blue-100/80">

            <Link
              to="/"
              className="transition hover:text-white"
            >
              Home
            </Link>

            <ChevronRight size={16} />

            <span className="font-medium text-white">
              Terms & Conditions
            </span>

          </div>

          {/* Heading */}

          <div className="max-w-4xl">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-5 py-2 text-blue-100 backdrop-blur">

              <ShieldCheck size={18} />

              Future Innovation Training & Placement Services

            </div>

            <h1 className="text-4xl font-extrabold leading-tight text-white md:text-6xl">

              Terms & Conditions

            </h1>

            <h2 className="mt-3 text-2xl font-semibold text-blue-200">

              नियम एवं शर्तें

            </h2>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-blue-100/90">

              Please read these Terms & Conditions carefully before using
              Future Innovation Training & Placement Services. By using this
              website, registering your profile, or applying for jobs, you
              agree to comply with all the terms mentioned below.

            </p>

            <p className="mt-4 text-lg leading-8 text-blue-100/90">

              कृपया हमारी वेबसाइट का उपयोग करने से पहले इन नियम एवं शर्तों
              को ध्यानपूर्वक पढ़ें। इस वेबसाइट का उपयोग करके, प्रोफाइल
              पंजीकृत करके या किसी नौकरी के लिए आवेदन करके आप नीचे दिए गए
              सभी नियमों एवं शर्तों से सहमत होते हैं।

            </p>

          </div>

        </div>

      </section>

      {/* ===========================
          CONTENT
      =========================== */}

      <section className="pb-24">

        <div className="container mx-auto px-4 md:px-6">

          {/* Company Card */}

          <div className="mb-10 rounded-3xl border border-blue-100 bg-white p-8 shadow-xl">

            <div className="grid gap-6 md:grid-cols-3">

              <div>

                <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-500">

                  Company

                </h3>

                <p className="mt-2 text-xl font-bold text-[#081B33]">

                  Future Innovation Training & Placement Services

                </p>

              </div>

              <div>


             

              </div>

              <div>

                <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-500">

                  Website Purpose

                </h3>

                <p className="mt-2 text-slate-700">

                  Job Consultancy, Training & Placement Assistance

                </p>

              </div>

            </div>

          </div>

          {/* ===========================
              TERM 1
          =========================== */}

          <div className="mb-8 rounded-3xl bg-white p-8 shadow-lg">

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2563EB] text-xl font-bold text-white">

                01

              </div>

              <div>

                <h2 className="text-2xl font-bold text-[#081B33]">

                  Genuine Information

                </h2>

                <p className="text-slate-500">

                  सही एवं सत्य जानकारी

                </p>

              </div>

            </div>

            <div className="mt-6 space-y-5">

              <div className="flex gap-3">

                <CheckCircle2 className="mt-1 text-[#2563EB]" />

                <p className="leading-8 text-slate-700">

                  Candidates must provide accurate and genuine personal,
                  educational, and professional information. Any false,
                  incomplete, or misleading information may result in the
                  rejection or cancellation of registration.

                </p>

              </div>

              <div className="flex gap-3">

                <CheckCircle2 className="mt-1 text-green-600" />

                <p className="leading-8 text-slate-700">

                  उम्मीदवार द्वारा दी गई सभी व्यक्तिगत, शैक्षणिक एवं
                  व्यावसायिक जानकारी सही एवं सत्य होनी चाहिए। गलत,
                  अधूरी या भ्रामक जानकारी पाए जाने पर पंजीकरण रद्द किया
                  जा सकता है।

                </p>

              </div>

            </div>

          </div>

          {/* ===========================
              TERM 2
          =========================== */}

          <div className="mb-8 rounded-3xl bg-white p-8 shadow-lg">

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2563EB] text-xl font-bold text-white">

                02

              </div>

              <div>

                <h2 className="text-2xl font-bold text-[#081B33]">

                  Valid Documents

                </h2>

                <p className="text-slate-500">

                  वैध दस्तावेज़

                </p>

              </div>

            </div>

            <div className="mt-6 space-y-5">

              <div className="flex gap-3">

                <FileText className="mt-1 text-[#2563EB]" />

                <p className="leading-8 text-slate-700">

                  Candidates must upload only genuine and valid documents.
                  Any fake, forged, or altered document may lead to immediate
                  cancellation of registration and future services.

                </p>

              </div>

              <div className="flex gap-3">

                <FileText className="mt-1 text-green-600" />

                <p className="leading-8 text-slate-700">

                  उम्मीदवार केवल वास्तविक एवं वैध दस्तावेज़ ही जमा करें।
                  फर्जी, नकली या परिवर्तित दस्तावेज़ मिलने पर पंजीकरण
                  तत्काल रद्द किया जा सकता है।

                </p>

              </div>

            </div>

          </div>
                    {/* ===========================
              TERM 3
          =========================== */}

          <div className="mb-8 rounded-3xl bg-white p-8 shadow-lg">

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2563EB] text-xl font-bold text-white">

                03

              </div>

              <div>

                <h2 className="text-2xl font-bold text-[#081B33]">
                  Registration
                </h2>

                <p className="text-slate-500">
                  पंजीकरण
                </p>

              </div>

            </div>

            <div className="mt-6 space-y-5">

              <div className="flex gap-3">

                <CheckCircle2 className="mt-1 text-[#2563EB]" />

                <p className="leading-8 text-slate-700">

                  Registration with Future Innovation Training & Placement
                  Services does not guarantee employment, interview selection,
                  or job confirmation. Registration only enables candidates to
                  access placement assistance and recruitment opportunities.

                </p>

              </div>

              <div className="flex gap-3">

                <CheckCircle2 className="mt-1 text-green-600" />

                <p className="leading-8 text-slate-700">

                  Future Innovation Training & Placement Services में
                  पंजीकरण कराने से नौकरी, इंटरव्यू कॉल या चयन की कोई
                  गारंटी नहीं मिलती। पंजीकरण केवल प्लेसमेंट सहायता एवं
                  भर्ती अवसरों के लिए किया जाता है।

                </p>

              </div>

            </div>

          </div>

          {/* ===========================
              TERM 4
          =========================== */}

          <div className="mb-8 rounded-3xl bg-white p-8 shadow-lg">

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2563EB] text-xl font-bold text-white">

                04

              </div>

              <div>

                <h2 className="text-2xl font-bold text-[#081B33]">
                  Selection Process
                </h2>

                <p className="text-slate-500">
                  चयन प्रक्रिया
                </p>

              </div>

            </div>

            <div className="mt-6 space-y-5">

              <div className="flex gap-3">

                <CheckCircle2 className="mt-1 text-[#2563EB]" />

                <p className="leading-8 text-slate-700">

                  Final selection completely depends upon the employer's
                  recruitment process, interview performance, eligibility,
                  verification, and company requirements.

                </p>

              </div>

              <div className="flex gap-3">

                <CheckCircle2 className="mt-1 text-green-600" />

                <p className="leading-8 text-slate-700">

                  अंतिम चयन पूरी तरह कंपनी की भर्ती प्रक्रिया,
                  इंटरव्यू प्रदर्शन, पात्रता एवं दस्तावेज़ सत्यापन पर
                  निर्भर करेगा।

                </p>

              </div>

            </div>

          </div>

          {/* ===========================
              TERM 5
          =========================== */}

          <div className="mb-8 rounded-3xl bg-white p-8 shadow-lg">

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2563EB] text-xl font-bold text-white">

                05

              </div>

              <div>

                <h2 className="text-2xl font-bold text-[#081B33]">
                  Interview Responsibility
                </h2>

                <p className="text-slate-500">
                  इंटरव्यू की जिम्मेदारी
                </p>

              </div>

            </div>

            <div className="mt-6 space-y-5">

              <div className="flex gap-3">

                <CheckCircle2 className="mt-1 text-[#2563EB]" />

                <p className="leading-8 text-slate-700">

                  Candidates are responsible for attending interviews on
                  the scheduled date and time. Missing interviews may affect
                  future placement opportunities.

                </p>

              </div>

              <div className="flex gap-3">

                <CheckCircle2 className="mt-1 text-green-600" />

                <p className="leading-8 text-slate-700">

                  निर्धारित तिथि एवं समय पर इंटरव्यू में उपस्थित होना
                  उम्मीदवार की जिम्मेदारी होगी। इंटरव्यू में अनुपस्थित
                  रहने पर भविष्य के अवसर प्रभावित हो सकते हैं।

                </p>

              </div>

            </div>

          </div>

          {/* ===========================
              TERM 6
          =========================== */}

          <div className="mb-8 rounded-3xl bg-white p-8 shadow-lg">

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2563EB] text-xl font-bold text-white">

                06

              </div>

              <div>

                <h2 className="text-2xl font-bold text-[#081B33]">
                  Service Charges
                </h2>

                <p className="text-slate-500">
                  सेवा शुल्क
                </p>

              </div>

            </div>

            <div className="mt-6 space-y-5">

              <div className="flex gap-3">

                <CheckCircle2 className="mt-1 text-[#2563EB]" />

                <p className="leading-8 text-slate-700">

                  Registration fees or service charges, if applicable,
                  shall be governed by company policy and are generally
                  non-refundable unless specifically stated otherwise.

                </p>

              </div>

              <div className="flex gap-3">

                <CheckCircle2 className="mt-1 text-green-600" />

                <p className="leading-8 text-slate-700">

                  यदि कोई पंजीकरण शुल्क या सेवा शुल्क लागू होता है,
                  तो वह कंपनी की नीति के अनुसार होगा तथा सामान्यतः
                  वापस नहीं किया जाएगा।

                </p>

              </div>

            </div>

          </div>

          {/* ===========================
              TERM 7
          =========================== */}

          <div className="mb-8 rounded-3xl bg-white p-8 shadow-lg">

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2563EB] text-xl font-bold text-white">

                07

              </div>

              <div>

                <h2 className="text-2xl font-bold text-[#081B33]">
                  Professional Conduct
                </h2>

                <p className="text-slate-500">
                  पेशेवर आचरण
                </p>

              </div>

            </div>

            <div className="mt-6 space-y-5">

              <div className="flex gap-3">

                <CheckCircle2 className="mt-1 text-[#2563EB]" />

                <p className="leading-8 text-slate-700">

                  Candidates are expected to maintain professional behaviour,
                  honesty, discipline, and respect during recruitment,
                  interviews, training, and employment.

                </p>

              </div>

              <div className="flex gap-3">

                <CheckCircle2 className="mt-1 text-green-600" />

                <p className="leading-8 text-slate-700">

                  उम्मीदवार भर्ती प्रक्रिया, इंटरव्यू, प्रशिक्षण एवं
                  नौकरी के दौरान ईमानदारी, अनुशासन एवं पेशेवर व्यवहार
                  बनाए रखें।

                </p>

              </div>

            </div>

          </div>

          {/* ===========================
              TERM 8
          =========================== */}

          <div className="mb-8 rounded-3xl bg-white p-8 shadow-lg">

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2563EB] text-xl font-bold text-white">

                08

              </div>

              <div>

                <h2 className="text-2xl font-bold text-[#081B33]">
                  Company Policies
                </h2>

                <p className="text-slate-500">
                  कंपनी के नियम
                </p>

              </div>

            </div>

            <div className="mt-6 space-y-5">

              <div className="flex gap-3">

                <CheckCircle2 className="mt-1 text-[#2563EB]" />

                <p className="leading-8 text-slate-700">

                  Selected candidates must follow all company rules,
                  attendance policies, workplace ethics, confidentiality,
                  and organizational guidelines.

                </p>

              </div>

              <div className="flex gap-3">

                <CheckCircle2 className="mt-1 text-green-600" />

                <p className="leading-8 text-slate-700">

                  चयनित उम्मीदवार को कंपनी के सभी नियम, उपस्थिति नीति,
                  कार्यस्थल के दिशा-निर्देश एवं गोपनीयता नियमों का पालन
                  करना अनिवार्य होगा।

                </p>

              </div>

            </div>

          </div>
                    {/* ===========================
              TERM 9
          =========================== */}

          <div className="mb-8 rounded-3xl bg-white p-8 shadow-lg">

            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2563EB] text-xl font-bold text-white">
                09
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#081B33]">
                  Salary & Benefits
                </h2>

                <p className="text-slate-500">
                  वेतन एवं सुविधाएँ
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-5">

              <div className="flex gap-3">
                <CheckCircle2 className="mt-1 text-[#2563EB]" />

                <p className="leading-8 text-slate-700">
                  Salary, incentives, allowances, and employment benefits are
                  decided solely by the hiring company. Future Innovation
                  Training & Placement Services shall not be responsible for
                  any changes made by the employer.
                </p>
              </div>

              <div className="flex gap-3">
                <CheckCircle2 className="mt-1 text-green-600" />

                <p className="leading-8 text-slate-700">
                  वेतन, प्रोत्साहन, भत्ते एवं अन्य सुविधाएँ संबंधित कंपनी
                  द्वारा निर्धारित की जाएंगी। इनमें किसी भी परिवर्तन के
                  लिए हमारी कंसल्टेंसी जिम्मेदार नहीं होगी।
                </p>
              </div>

            </div>

          </div>

          {/* ===========================
              TERM 10
          =========================== */}

          <div className="mb-8 rounded-3xl bg-white p-8 shadow-lg">

            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2563EB] text-xl font-bold text-white">
                10
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#081B33]">
                  Privacy
                </h2>

                <p className="text-slate-500">
                  गोपनीयता
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-5">

              <div className="flex gap-3">
                <CheckCircle2 className="mt-1 text-[#2563EB]" />

                <p className="leading-8 text-slate-700">
                  Candidate information and documents will be used only for
                  recruitment, verification, placement assistance, and
                  communication purposes.
                </p>
              </div>

              <div className="flex gap-3">
                <CheckCircle2 className="mt-1 text-green-600" />

                <p className="leading-8 text-slate-700">
                  उम्मीदवार की जानकारी एवं दस्तावेज़ केवल भर्ती, सत्यापन,
                  प्लेसमेंट सहायता एवं आवश्यक संचार के लिए उपयोग किए जाएंगे।
                </p>
              </div>

            </div>

          </div>

          {/* ===========================
              TERM 11
          =========================== */}

          <div className="mb-8 rounded-3xl bg-white p-8 shadow-lg">

            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2563EB] text-xl font-bold text-white">
                11
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#081B33]">
                  No Employment Guarantee
                </h2>

                <p className="text-slate-500">
                  नौकरी की गारंटी नहीं
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-5">

              <div className="flex gap-3">
                <CheckCircle2 className="mt-1 text-[#2563EB]" />

                <p className="leading-8 text-slate-700">
                  We provide recruitment and placement assistance only. We do
                  not guarantee employment, salary, promotion, or job
                  continuity.
                </p>
              </div>

              <div className="flex gap-3">
                <CheckCircle2 className="mt-1 text-green-600" />

                <p className="leading-8 text-slate-700">
                  हमारी संस्था केवल भर्ती एवं प्लेसमेंट सहायता प्रदान करती
                  है। नौकरी, वेतन, पदोन्नति या नौकरी की निरंतरता की कोई
                  गारंटी नहीं दी जाती।
                </p>
              </div>

            </div>

          </div>

          {/* ===========================
              TERM 12
          =========================== */}

          <div className="mb-8 rounded-3xl bg-white p-8 shadow-lg">

            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2563EB] text-xl font-bold text-white">
                12
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#081B33]">
                  Cancellation
                </h2>

                <p className="text-slate-500">
                  पंजीकरण रद्द करना
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-5">

              <div className="flex gap-3">
                <CheckCircle2 className="mt-1 text-[#2563EB]" />

                <p className="leading-8 text-slate-700">
                  We reserve the right to reject or cancel any registration if
                  false, misleading, or fraudulent information is found.
                </p>
              </div>

              <div className="flex gap-3">
                <CheckCircle2 className="mt-1 text-green-600" />

                <p className="leading-8 text-slate-700">
                  गलत, भ्रामक या फर्जी जानकारी पाए जाने पर संस्था किसी भी
                  पंजीकरण को बिना पूर्व सूचना के रद्द कर सकती है।
                </p>
              </div>

            </div>

          </div>

          {/* ===========================
              TERM 13
          =========================== */}

          <div className="mb-8 rounded-3xl bg-white p-8 shadow-lg">

            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2563EB] text-xl font-bold text-white">
                13
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#081B33]">
                  Contact Information
                </h2>

                <p className="text-slate-500">
                  संपर्क जानकारी
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-5">

              <div className="flex gap-3">
                <CheckCircle2 className="mt-1 text-[#2563EB]" />

                <p className="leading-8 text-slate-700">
                  Candidates must keep their mobile number, email address, and
                  communication details updated to receive interview calls and
                  job notifications.
                </p>
              </div>

              <div className="flex gap-3">
                <CheckCircle2 className="mt-1 text-green-600" />

                <p className="leading-8 text-slate-700">
                  उम्मीदवार अपना मोबाइल नंबर, ईमेल एवं संपर्क विवरण सदैव
                  अपडेट रखें ताकि इंटरव्यू एवं नौकरी संबंधी सूचना समय पर
                  प्राप्त हो सके।
                </p>
              </div>

            </div>

          </div>

          {/* ===========================
              TERM 14
          =========================== */}

          <div className="mb-8 rounded-3xl bg-white p-8 shadow-lg">

            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2563EB] text-xl font-bold text-white">
                14
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#081B33]">
                  Modification of Terms
                </h2>

                <p className="text-slate-500">
                  नियमों में परिवर्तन
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-5">

              <p className="leading-8 text-slate-700">
                Future Innovation Training & Placement Services reserves the
                right to update these Terms & Conditions at any time without
                prior notice.
              </p>

              <p className="leading-8 text-slate-700">
                संस्था बिना पूर्व सूचना के इन नियमों एवं शर्तों में संशोधन
                करने का अधिकार रखती है।
              </p>

            </div>

          </div>

          {/* ===========================
              TERM 15
          =========================== */}

          <div className="mb-8 rounded-3xl bg-white p-8 shadow-lg">

            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2563EB] text-xl font-bold text-white">
                15
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#081B33]">
                  Limitation of Liability
                </h2>

                <p className="text-slate-500">
                  उत्तरदायित्व
                </p>
              </div>
            </div>

            <div className="mt-6">

              <p className="leading-8 text-slate-700">
                We are not responsible for company decisions, interview
                cancellations, offer withdrawal, salary disputes, or employment
                termination.
              </p>

              <p className="mt-5 leading-8 text-slate-700">
                कंपनी के निर्णय, इंटरव्यू रद्द होने, ऑफर वापस लेने, वेतन
                विवाद या नौकरी समाप्त होने के लिए संस्था जिम्मेदार नहीं होगी।
              </p>

            </div>

          </div>

          {/* ===========================
              TERM 16
          =========================== */}

          <div className="mb-8 rounded-3xl bg-white p-8 shadow-lg">

            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2563EB] text-xl font-bold text-white">
                16
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#081B33]">
                  Legal Jurisdiction
                </h2>

                <p className="text-slate-500">
                  न्यायिक क्षेत्र
                </p>
              </div>
            </div>

            <div className="mt-6">

              <p className="leading-8 text-slate-700">
                All disputes shall be subject to the jurisdiction of the
                competent courts in Dewas, Madhya Pradesh.
              </p>

              <p className="mt-5 leading-8 text-slate-700">
                किसी भी कानूनी विवाद की स्थिति में न्यायिक क्षेत्र देवास,
                मध्य प्रदेश रहेगा।
              </p>

            </div>

          </div>

          {/* ===========================
              TERM 17
          =========================== */}

          <div className="rounded-3xl border-2 border-[#2563EB]/20 bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] p-10 text-white shadow-xl">

            <h2 className="text-3xl font-bold">
              Acceptance / स्वीकृति
            </h2>

            <p className="mt-6 text-lg leading-9 text-blue-100">
              By using this website, registering your profile, or applying for
              any job through Future Innovation Training & Placement Services,
              you confirm that you have read, understood, and accepted all the
              Terms & Conditions mentioned above.
            </p>

            <p className="mt-6 text-lg leading-9 text-blue-100">
              इस वेबसाइट का उपयोग करके, प्रोफाइल पंजीकृत करके या किसी भी
              नौकरी के लिए आवेदन करके आप पुष्टि करते हैं कि आपने ऊपर दिए
              गए सभी नियम एवं शर्तों को पढ़ लिया है, समझ लिया है तथा उनसे
              सहमत हैं।
            </p>

          </div>

        </div>

      </section>

    </main>
  );
}