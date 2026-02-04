import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { JobCard } from "./components/JobCard";
import { JobDetails } from "./components/JobDetails";


// --- Enhanced Mock Data ---
  const JOBS_DATA = [
    {
      id: 1,
      title: "Senior Product Designer",
      company: "Nebula Studios",
      logo: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=100&h=100&fit=crop",
      location: "Remote (Worldwide)",
      type: "Full-time",
      salary: "$140k - $180k",
      level: "Senior",
      posted: "12 hours ago",
      tags: ["Design", "Figma", "Management"],
      applicants: 34,
      isNew: true,
      description:
        "We are seeking an exceptional Senior Product Designer to lead the design of our next-generation SaaS platform. You will work closely with product and engineering to define the future of our user experience.",
      responsibilities: [
        "Lead design initiatives from concept to launch.",
        "Mentor junior designers and establish design systems.",
        "Conduct user research and usability testing.",
        "Collaborate with stakeholders to align on business goals.",
      ],
      companyInfo: {
        name: "Nebula Studios",
        industry: "SaaS & Tech",
        employees: "50-100",
        founded: "2018",
        website: "nebula.com",
        description:
          "Nebula Studios is building the future of collaborative workspaces. We are a remote-first team dedicated to creating intuitive tools for modern teams.",
        image:
          "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=400&fit=crop",
      },
    },
    {
      id: 2,
      title: "Frontend Developer (React)",
      company: "Vertex AI",
      logo: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=100&h=100&fit=crop",
      location: "San Francisco, CA",
      type: "Full-time",
      salary: "$160k - $200k",
      level: "Mid-Senior",
      posted: "2 days ago",
      tags: ["React", "TypeScript", "WebGL"],
      applicants: 128,
      isUrgent: true,
      description:
        "Join Vertex AI to build high-performance interfaces for our machine learning models. You need a deep understanding of React, performance optimization, and state management.",
      responsibilities: [
        "Develop reusable React components and libraries.",
        "Optimize applications for maximum speed and scalability.",
        "Collaborate with backend engineers to integrate APIs.",
        "Write clean, maintainable, and testable code.",
      ],
      companyInfo: {
        name: "Vertex AI",
        industry: "Artificial Intelligence",
        employees: "200-500",
        founded: "2015",
        website: "vertexai.io",
        description:
          "Vertex AI is at the forefront of artificial intelligence research, providing accessible AI tools for developers and enterprises.",
        image:
          "https://images.unsplash.com/photo-1481487484168-9b995ecc1669?w=800&h=400&fit=crop",
      },
    },
    {
      id: 3,
      title: "Marketing Director",
      company: "Growth Rocket",
      logo: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=100&h=100&fit=crop",
      location: "London, UK",
      type: "Full-time",
      salary: "£90k - £120k",
      level: "Director",
      posted: "5 days ago",
      tags: ["Strategy", "SEO", "Branding"],
      applicants: 15,
      description:
        "We are looking for a visionary Marketing Director to scale our brand presence in the European market. Experience with B2B marketing strategies is essential.",
      responsibilities: [
        "Define and execute comprehensive marketing strategies.",
        "Manage the marketing budget and ROI analysis.",
        "Lead a team of content writers, designers, and SEO specialists.",
        "Represent the company at industry events.",
      ],
      companyInfo: {
        name: "Growth Rocket",
        industry: "Marketing Agency",
        employees: "100-200",
        founded: "2012",
        website: "growthrocket.co.uk",
        description:
          "Growth Rocket helps hyper-growth startups scale their user base through data-driven marketing campaigns.",
        image:
          "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=400&fit=crop",
      },
    },
    {
      id: 4,
      title: "Blockchain Engineer",
      company: "CryptoChain",
      logo: "https://images.unsplash.com/photo-1639322537228-f710d846310a?w=100&h=100&fit=crop",
      location: "Remote",
      type: "Contract",
      salary: "$120/hr",
      level: "Expert",
      posted: "1 week ago",
      tags: ["Solidity", "Web3", "Rust"],
      applicants: 56,
      description:
        "Help us build the next generation of decentralized finance protocols. Strong knowledge of cryptography and smart contracts is required.",
      responsibilities: [
        "Design and implement smart contracts.",
        "Audit code for security vulnerabilities.",
        "Integrate with various blockchain networks.",
        "Contribute to open-source Web3 libraries.",
      ],
      companyInfo: {
        name: "CryptoChain",
        industry: "FinTech / Web3",
        employees: "20-50",
        founded: "2020",
        website: "cryptochain.io",
        description:
          "CryptoChain is building a decentralized infrastructure for the future of finance, prioritizing security and transparency.",
        image:
          "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=400&fit=crop",
      },
    },
  ];

const App = () => {
  const [view, setView] = useState("list");
  const [selectedJob, setSelectedJob] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [theme, setTheme] = useState("dark"); // Default to dark for premium feel

  // Effect to handle DOM class toggling
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const filteredJobs = JOBS_DATA.filter(
    (job) =>
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
  );

  

  return (
    <div className="min-h-screen relative bg-slate-50 dark:bg-[#030014] transition-colors duration-300">
      {/* Subtle Background Pattern */}
      <div
        className="fixed inset-0 z-0 bg-pattern pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      ></div>
      {/* Dark Mode Pattern Override via CSS if needed, but bg-pattern handles opacity via class */}

      <div className="relative z-10">
        <Navbar
          onHomeClick={() => setView("list")}
          theme={theme}
          toggleTheme={toggleTheme}
        />

        <main>
          <AnimatePresence mode="wait">
            {view === "list" ? (
              <motion.div
                key="list"
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Hero setSearchTerm={setSearchTerm} />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
                  <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                        Recommended Jobs
                      </h2>
                      <p className="text-slate-600 dark:text-slate-400 mt-1">
                        Based on your profile and activity
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 rounded-lg bg-white dark:bg-white/10 text-slate-800 dark:text-white text-sm font-medium hover:bg-slate-50 dark:hover:bg-white/20 transition border border-slate-200 dark:border-white/10 shadow-sm">
                        Filter
                      </button>
                      <button className="px-4 py-2 rounded-lg bg-white dark:bg-white/10 text-slate-800 dark:text-white text-sm font-medium hover:bg-slate-50 dark:hover:bg-white/20 transition border border-slate-200 dark:border-white/10 shadow-sm">
                        Sort by
                      </button>
                    </div>
                  </div>

                  {filteredJobs.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {filteredJobs.map((job) => (
                        <JobCard
                          key={job.id}
                          job={job}
                          onClick={(j) => {
                            setSelectedJob(j);
                            setView("details");
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="glass-panel p-12 rounded-2xl text-center">
                      <div className="w-20 h-20 bg-slate-100 dark:bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                        <i className="fas fa-search text-3xl text-slate-400 dark:text-gray-500"></i>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                        No jobs found
                      </h3>
                      <p className="text-slate-500 dark:text-gray-400">
                        Try adjusting your search terms
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <JobDetails
                key="details"
                job={selectedJob}
                onBack={() => {
                  setView("list");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />
            )}
          </AnimatePresence>
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200 dark:border-white/5 bg-white dark:bg-[#030014] pt-16 pb-8 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
              <div className="col-span-1 md:col-span-1">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-400 rounded-lg flex items-center justify-center text-white font-bold">
                    A
                  </div>
                  <span className="font-bold text-slate-900 dark:text-white">
                    AbidJobPortal
                  </span>
                </div>
                <p className="text-slate-500 dark:text-gray-500 text-sm leading-relaxed">
                  Connecting the world's best talent with the most innovative
                  companies. Built for the future of work.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white mb-4">
                  For Candidates
                </h4>
                <ul className="space-y-2 text-sm text-slate-500 dark:text-gray-500">
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary-600 dark:hover:text-primary-400 transition"
                    >
                      Browse Jobs
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary-600 dark:hover:text-primary-400 transition"
                    >
                      Candidate Dashboard
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary-600 dark:hover:text-primary-400 transition"
                    >
                      Saved Jobs
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary-600 dark:hover:text-primary-400 transition"
                    >
                      Job Alerts
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white mb-4">
                  For Employers
                </h4>
                <ul className="space-y-2 text-sm text-slate-500 dark:text-gray-500">
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary-600 dark:hover:text-primary-400 transition"
                    >
                      Post a Job
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary-600 dark:hover:text-primary-400 transition"
                    >
                      Pricing Plans
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary-600 dark:hover:text-primary-400 transition"
                    >
                      Employer Branding
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary-600 dark:hover:text-primary-400 transition"
                    >
                      Recruiting Solutions
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white mb-4">
                  Support
                </h4>
                <ul className="space-y-2 text-sm text-slate-500 dark:text-gray-500">
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary-600 dark:hover:text-primary-400 transition"
                    >
                      Help Center
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary-600 dark:hover:text-primary-400 transition"
                    >
                      Terms of Service
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary-600 dark:hover:text-primary-400 transition"
                    >
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary-600 dark:hover:text-primary-400 transition"
                    >
                      Contact Us
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="border-t border-slate-100 dark:border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-sm text-slate-400">
                © 2023 AbidJobPortal Inc. All rights reserved.
              </div>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="text-slate-400 dark:text-slate-600 hover:text-primary-600 dark:hover:text-white transition"
                >
                  <i className="fab fa-twitter"></i>
                </a>
                <a
                  href="#"
                  className="text-slate-400 dark:text-slate-600 hover:text-primary-600 dark:hover:text-white transition"
                >
                  <i className="fab fa-linkedin"></i>
                </a>
                <a
                  href="#"
                  className="text-slate-400 dark:text-slate-600 hover:text-primary-600 dark:hover:text-white transition"
                >
                  <i className="fab fa-instagram"></i>
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
