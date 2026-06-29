import React from 'react'
import { FaInstagramSquare } from "react-icons/fa";
const Footer = () => {
  return (
    <>
    <footer className="bg-slate-950 text-slate-300 mt-auto bottom-0 z-50">
      <div className="max-w-full mx-auto px-6 lg:px-10 py-14">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-white">
              Alum<span className="text-[#2563EB]">Net</span>
            </h2>

            <p className="mt-4 text-sm leading-6 text-slate-400 w-60">
              Connecting students and alumni through mentorship,
              networking, career opportunities, and meaningful
              conversations.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-6">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-[#2563EB] transition-all duration-300 flex items-center justify-center"
              >
                <img src="https://images.icon-icons.com/2429/PNG/512/linkedin_logo_icon_147268.png" alt="linkedin_logo"/>
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-[#2563EB] transition-all duration-300 flex items-center justify-center"
              >
                <img src="https://img.magnific.com/free-vector/new-2023-twitter-logo-x-icon-design_1017-45418.jpg?semt=ais_hybrid&w=740&q=80" alt="twitter_logo" className='rounded-3xl'/>
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-[#2563EB] transition-all duration-300 flex items-center justify-center"
              >
                <img src="https://unblast.com/wp-content/uploads/2025/07/instagram-logo-colored.jpg" alt="insta_logo" className='rounded-3xl'/>
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-[#2563EB] transition-all duration-300 flex items-center justify-center"
              >
                <img src="https://images.icon-icons.com/3685/PNG/512/github_logo_icon_229278.png" alt="github_logo" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="hover:text-[#2563EB] transition-colors">
                  Home
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#2563EB] transition-colors">
                  Alumni Directory
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#2563EB] transition-colors">
                  Mentorship
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#2563EB] transition-colors">
                  Events
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#2563EB] transition-colors">
                  Success Stories
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Resources
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="hover:text-[#2563EB] transition-colors">
                  Career Guidance
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#2563EB] transition-colors">
                  Resume Reviews
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#2563EB] transition-colors">
                  Internship Support
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#2563EB] transition-colors">
                  Community Forum
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#2563EB] transition-colors">
                  FAQs
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-800 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>© 2026 AlumNet. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#2563EB] transition-colors">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-[#2563EB] transition-colors">
              Terms of Service
            </a>

            <a href="#" className="hover:text-[#2563EB] transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
    </>
  )
}

export default Footer