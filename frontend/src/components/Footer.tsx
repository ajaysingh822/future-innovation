import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
 Twitter,
  Linkedin,
  Instagram,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#081B33] pt-16 pb-8 text-white/80 lg:pt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Top Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 pb-14">

          {/* Company Info */}
          <div className="lg:col-span-2 text-center sm:text-left">

            <div className="flex items-center justify-center sm:justify-start gap-3 mb-5">

              <img
                src="/images/logo.jpeg"
                alt="Future Innovation
                 Training & Placement Services"
                className="w-14 h-14 md:w-16 md:h-16 rounded-xl object-cover"
              />

              <h2 className="text-2xl font-bold leading-none text-white md:text-3xl">
                Future Innovation{" "}
                <span className="text-[#60A5FA]">Training & Placement Services</span>
              </h2>

            </div>

            <p className="mx-auto max-w-md leading-7 text-white/70 sm:mx-0">
              Premium recruitment and HR services connecting top talent with
              outstanding opportunities across Central India and beyond.
            </p>

            <div className="flex justify-center sm:justify-start gap-4 mt-8 flex-wrap">

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-slate-800 hover:bg-primary hover:text-white duration-300 flex items-center justify-center"
              >
                <Facebook size={18} />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-slate-800 hover:bg-primary hover:text-white duration-300 flex items-center justify-center"
              >
                <Twitter size={18} />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-slate-800 hover:bg-primary hover:text-white duration-300 flex items-center justify-center"
              >
                <Linkedin size={18} />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-slate-800 hover:bg-primary hover:text-white duration-300 flex items-center justify-center"
              >
                <Instagram size={18} />
              </a>

            </div>
          </div>

          {/* Company */}
          <div className="text-center sm:text-left">

            <h3 className="text-white text-xl font-semibold mb-6">
              Company
            </h3>

            <ul className="space-y-3">

              <li>
                <a href="#" className="hover:text-primary duration-300">
                  About Us
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-primary duration-300">
                  Our Services
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-primary duration-300">
                  Careers
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-primary duration-300">
                  Privacy Policy
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-primary duration-300">
                  Terms of Service
                </a>
              </li>

            </ul>

          </div>

          {/* Candidates */}
          <div className="text-center sm:text-left">

            <h3 className="text-white text-xl font-semibold mb-6">
              Candidates
            </h3>

            <ul className="space-y-3">

              <li>
                <a href="#" className="hover:text-primary duration-300">
                  Browse Jobs
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-primary duration-300">
                  Browse Categories
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-primary duration-300">
                  Submit Resume
                </a>
              </li>

              <li>
                <a href="/jobs" className="hover:text-primary duration-300">
                  Job Alerts
                </a>
              </li>

            </ul>

          </div>

          {/* Contact */}
          <div className="text-center sm:text-left">

            <h3 className="text-white text-xl font-semibold mb-6">
              Contact Us
            </h3>

            <ul className="space-y-5">

              <li className="flex items-start justify-center sm:justify-start gap-3">

                <MapPin
                  className="mt-1 flex-shrink-0 text-[#60A5FA]"
                  size={20}
                />

               <span className="leading-6 text-white/70">
  Office No. 2, Shree Sanwariya Complex,
  <br />
  2nd Floor, Near DCB Bank,
  <br />
  Moti Bangla, Dewas, M.P. - 455001
</span>
              </li>

              <li className="flex items-center justify-center sm:justify-start gap-3">

                <Phone
                  className="flex-shrink-0 text-[#60A5FA]"
                  size={20}
                />

                <span>+91 79 7406 5468</span>

              </li>

              <li className="flex items-center justify-center sm:justify-start gap-3">

                <Mail
                  className="flex-shrink-0 text-[#60A5FA]"
                  size={20}
                />

                <span className="break-all">
                  hr@sandeep.com
                </span>

              </li>

            </ul>

          </div>

        </div>

        {/* Bottom */}

        <div className="border-t border-white/10 pt-6">

          <div className="flex flex-col md:flex-row items-center justify-between gap-5">

            <p className="text-center text-sm text-white/60 md:text-left">
              © {new Date().getFullYear()} Future Innovation
Training & Placement Services Services.
              All Rights Reserved.
            </p>

            <div className="flex flex-wrap justify-center gap-6 text-sm">

              <a
                href="#"
                className="text-slate-500 hover:text-white duration-300"
              >
                Privacy
              </a>

              <a
                href="#"
                className="text-slate-500 hover:text-white duration-300"
              >
                Terms
              </a>

              <a
                href="#"
                className="text-slate-500 hover:text-white duration-300"
              >
                Sitemap
              </a>

            </div>

          </div>

        </div>

      </div>
    </footer>
  );
}