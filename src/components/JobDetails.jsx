import { motion } from "framer-motion";
import { useState } from "react";
import { JobCard } from "./JobCard";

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


export const JobDetails = ({ job, onBack }) => {
            return (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
                    <button 
                        onClick={onBack}
                        className="mb-8 flex items-center text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition gap-2 group bg-slate-100 dark:bg-white/5 px-4 py-2 rounded-full border border-slate-200 dark:border-white/10 hover:bg-slate-200 dark:hover:bg-white/10"
                    >
                        <i className="fas fa-arrow-left transform group-hover:-translate-x-1 transition"></i> Back to Search
                    </button>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Content Column */}
                        <div className="lg:col-span-2 space-y-8">
                            
                            {/* Header Card */}
                            <motion.div 
                                layoutId={`card-${job.id}`}
                                className="glass-panel p-8 rounded-3xl relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600/10 dark:bg-primary-600/20 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                                
                                <div className="flex flex-col sm:flex-row gap-6 relative z-10">
                                    <img src={job.logo} alt={job.company} className="w-24 h-24 rounded-2xl object-cover shadow-xl border-2 border-slate-100 dark:border-white/10" />
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{job.title}</h1>
                                            {job.isUrgent && <span className="bg-red-500/20 text-red-600 dark:text-red-400 text-xs px-2 py-1 rounded font-bold border border-red-500/20">URGENT</span>}
                                        </div>
                                        <p className="text-lg text-primary-600 dark:text-primary-300 font-medium">{job.company}</p>
                                        
                                        <div className="flex flex-wrap gap-4 mt-4 text-sm text-slate-600 dark:text-gray-300">
                                            <span className="flex items-center gap-2"><i className="fas fa-globe text-slate-400 dark:text-gray-500"></i> {job.location}</span>
                                            <span className="flex items-center gap-2"><i className="fas fa-briefcase text-slate-400 dark:text-gray-500"></i> {job.type}</span>
                                            <span className="flex items-center gap-2"><i className="fas fa-dollar-sign text-slate-400 dark:text-gray-500"></i> {job.salary}</span>
                                        </div>
                                    </div>
                                    <div className="flex flex-col justify-between items-end gap-2">
                                        <button className="text-slate-400 hover:text-red-500 transition"><i className="far fa-heart text-xl"></i></button>
                                        <button className="text-slate-400 hover:text-primary-500 transition"><i className="fas fa-share-alt text-xl"></i></button>
                                    </div>
                                </div>
                            </motion.div>

                            {/* About Company Section */}
                            <div className="glass-panel rounded-3xl overflow-hidden">
                                <div className="h-48 w-full relative">
                                    <img src={job.companyInfo.image} alt="Office" className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#0f0e17] to-transparent"></div>
                                </div>
                                <div className="p-8">
                                    <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">About {job.companyInfo.name}</h2>
                                    <p className="text-slate-600 dark:text-gray-400 mb-6 leading-relaxed">{job.companyInfo.description}</p>
                                    <div className="flex flex-wrap gap-4 text-sm">
                                        <div className="bg-slate-100 dark:bg-white/5 px-4 py-2 rounded-lg border border-slate-200 dark:border-white/5">
                                            <span className="block text-slate-500 dark:text-gray-500 text-xs">Industry</span>
                                            <span className="text-slate-900 dark:text-white">{job.companyInfo.industry}</span>
                                        </div>
                                        <div className="bg-slate-100 dark:bg-white/5 px-4 py-2 rounded-lg border border-slate-200 dark:border-white/5">
                                            <span className="block text-slate-500 dark:text-gray-500 text-xs">Employees</span>
                                            <span className="text-slate-900 dark:text-white">{job.companyInfo.employees}</span>
                                        </div>
                                        <div className="bg-slate-100 dark:bg-white/5 px-4 py-2 rounded-lg border border-slate-200 dark:border-white/5">
                                            <span className="block text-slate-500 dark:text-gray-500 text-xs">Founded</span>
                                            <span className="text-slate-900 dark:text-white">{job.companyInfo.founded}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Job Description */}
                            <div className="glass-panel p-8 rounded-3xl">
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Job Description</h2>
                                <p className="text-slate-600 dark:text-gray-300 leading-relaxed mb-6">
                                    {job.description}
                                </p>
                                
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Key Responsibilities</h3>
                                <ul className="space-y-3 mb-8">
                                    {job.responsibilities.map((item, i) => (
                                        <li key={i} className="flex items-start gap-3 text-slate-600 dark:text-gray-400">
                                            <i className="fas fa-check text-primary-500 mt-1"></i>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>

                                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Skills Required</h3>
                                <div className="flex flex-wrap gap-2">
                                    {job.tags.map((tag, i) => (
                                        <span key={i} className="px-4 py-2 bg-primary-50 dark:bg-primary-500/10 border border-primary-200 dark:border-primary-500/20 text-primary-700 dark:text-primary-300 rounded-lg text-sm font-medium">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                             {/* Similar Jobs Placeholder */}
                             <div>
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Similar Jobs</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {JOBS_DATA.filter(j => j.id !== job.id).slice(0, 2).map(similarJob => (
                                        <JobCard key={similarJob.id} job={similarJob} onClick={() => window.scrollTo(0,0)} />
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Sticky Sidebar */}
                        <div className="lg:col-span-1">
                            <motion.div 
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="sticky top-24"
                            >
                                <div className="glass-panel p-6 rounded-2xl border-t-4 border-t-primary-500">
                                    <div className="mb-6 text-center">
                                        <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">{job.salary}</div>
                                        <div className="text-slate-500 dark:text-gray-500 text-sm">Estimated yearly salary</div>
                                    </div>
                                    
                                    <button className="w-full bg-gradient-to-r from-primary-600 to-accent-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary-600/30 hover:shadow-primary-600/50 transition-all mb-4 hover:-translate-y-1">
                                        Apply Now
                                    </button>
                                    
                                    <div className="grid grid-cols-2 gap-4 mb-6">
                                        <button className="bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white font-medium py-3 rounded-xl hover:bg-slate-200 dark:hover:bg-white/10 transition">
                                            <i className="far fa-envelope mr-2"></i> Message
                                        </button>
                                        <button className="bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white font-medium py-3 rounded-xl hover:bg-slate-200 dark:hover:bg-white/10 transition">
                                            <i className="far fa-bookmark mr-2"></i> Save
                                        </button>
                                    </div>

                                    <div className="text-center">
                                        <div className="text-sm text-slate-500 dark:text-gray-500 mb-2">Share this job</div>
                                        <div className="flex justify-center gap-4">
                                            <a href="#" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-500 dark:text-gray-400 hover:bg-slate-200 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white transition"><i className="fab fa-twitter"></i></a>
                                            <a href="#" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-500 dark:text-gray-400 hover:bg-slate-200 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white transition"><i className="fab fa-linkedin-in"></i></a>
                                            <a href="#" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-500 dark:text-gray-400 hover:bg-slate-200 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white transition"><i className="fab fa-facebook-f"></i></a>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            );
        };