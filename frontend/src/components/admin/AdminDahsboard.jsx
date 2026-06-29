import React from "react";
import Navbar from "../Navbar";
import Footer from "../Footer";
import {
  FiSearch,
  FiUsers,
  FiAward,
  FiCalendar,
  FiBriefcase,
  FiMessageSquare,
} from "react-icons/fi";
import { IoSchoolOutline } from "react-icons/io5";

const AdminDashboard = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="grow">
        <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-800 antialiased">
          {/* --- HERO SECTION --- */}
          <section className="relative overflow-hidden bg-linear-to-r from-blue-50/50 via-white to-transparent pt-12 pb-24 md:pt-20">
            <div className="mx-auto max-w-7xl px-6">
              <div className="grid items-center gap-12 lg:grid-cols-12">
                {/* Left Content */}
                <div className="space-y-6 lg:col-span-5 text-center lg:text-left">
                  <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl leading-[1.15]">
                    Stronger Together, <br />
                    <span className="text-[#2563EB]">Always Connected</span>
                  </h1>
                  <p className="max-w-md mx-auto lg:mx-0 text-base leading-relaxed text-slate-500">
                    AlumNet is the official platform to connect, network,
                    and grow with our alumni community.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                    <button className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-blue-700 transition-all">
                      Join Our Community <span>→</span>
                    </button>
                    <button className="w-full sm:w-auto rounded-lg border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 transition-all">
                      Explore Alumni
                    </button>
                  </div>

                  {/* Social Proof / Avatars */}
                  <div className="flex items-center justify-center lg:justify-start gap-3 pt-4">
                    <div className="flex -space-x-2">
                      <img
                        className="h-8 w-8 rounded-full border-2 border-white object-cover"
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                        alt="Alumni"
                      />
                      <img
                        className="h-8 w-8 rounded-full border-2 border-white object-cover"
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80"
                        alt="Alumni"
                      />
                      <img
                        className="h-8 w-8 rounded-full border-2 border-white object-cover"
                        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80"
                        alt="Alumni"
                      />
                      <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#2563EB] text-[10px] font-bold text-white">
                        +2K
                      </div>
                    </div>
                    <p className="text-xs font-medium text-slate-500">
                      Join thousands of alumni and students
                    </p>
                  </div>
                </div>

                {/* Right Graphics/Image Banner */}
                <div className="relative lg:col-span-7 h-87.5 sm:h-112.5 lg:h-125 w-full rounded-2xl overflow-hidden shadow-xl lg:shadow-none">
                  <div className="absolute inset-0 z-10 bg-linear-to-r from-white via-white/20 to-transparent hidden lg:block" />
                  <img
                    src="https://images.unsplash.com/photo-1658235081452-c2ded30b8d9f?q=80&w=1114&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Graduation celebration background"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* --- STATS COUNTER GRID --- */}
          <section className="relative z-20 mx-auto -mt-16 max-w-7xl px-6">
            <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
              {/* Card 1 */}
              <div className="flex items-center gap-4 rounded-xl border border-slate-50 bg-white p-5 shadow-sm">
                <div className="rounded-xl bg-blue-50 p-3.5 text-[#2563EB]">
                  <FiUsers className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-slate-900">
                    12,500+
                  </p>
                  <p className="text-xs font-medium text-slate-400">Alumni</p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="flex items-center gap-4 rounded-xl border border-slate-50 bg-white p-5 shadow-sm">
                <div className="rounded-xl bg-emerald-50 p-3.5 text-emerald-600">
                  <FiAward className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-slate-900">
                    150+
                  </p>
                  <p className="text-xs font-medium text-slate-400">
                    Companies
                  </p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="flex items-center gap-4 rounded-xl border border-slate-50 bg-white p-5 shadow-sm">
                <div className="rounded-xl bg-purple-50 p-3.5 text-purple-600">
                  <FiCalendar className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-slate-900">
                    250+
                  </p>
                  <p className="text-xs font-medium text-slate-400">Events</p>
                </div>
              </div>

              {/* Card 4 */}
              <div className="flex items-center gap-4 rounded-xl border border-slate-50 bg-white p-5 shadow-sm">
                <div className="rounded-xl bg-orange-50 p-3.5 text-orange-600">
                  <FiUsers className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-slate-900">
                    1,200+
                  </p>
                  <p className="text-xs font-medium text-slate-400">
                    Mentorships
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* --- SERVICES / WHAT WE OFFER SECTION --- */}
          <section className="mx-auto max-w-7xl px-6 py-24 text-center">
            <div className="space-y-2">
              <p className="text-[11px] font-bold tracking-widest text-[#2563EB] uppercase">
                What We Offer
              </p>
              <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                Everything You Need to Stay Connected
              </h2>
              <div className="mx-auto h-0.75 w-10 bg-[#2563EB] rounded-full mt-4" />
            </div>

            {/* Features Cards Grid */}
            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 text-left">
              {/* Feature 1 */}
              <div className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-md transition-all">
                <div className="mb-4 inline-block rounded-xl bg-blue-50 p-3 text-[#2563EB]">
                  <FiUsers className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">
                  Alumni Directory
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  Find and connect with alumni from your college and beyond.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-md transition-all">
                <div className="mb-4 inline-block rounded-xl bg-emerald-50 p-3 text-emerald-600">
                  <FiMessageSquare className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">Mentorship</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  Seek guidance, share knowledge, and grow together.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-md transition-all">
                <div className="mb-4 inline-block rounded-xl bg-purple-50 p-3 text-purple-600">
                  <FiCalendar className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">Events</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  Join alumni events, webinars, and campus activities.
                </p>
              </div>

              {/* Feature 4 */}
              {/* <div className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-md transition-all">
                <div className="mb-4 inline-block rounded-xl bg-orange-50 p-3 text-orange-600">
                  <FiBriefcase className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">
                  Career Opportunities
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  Discover job openings and connect with top employers.
                </p>
              </div> */}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AdminDashboard;
