import React from "react";
import { motion } from "framer-motion";


export const JobCard = ({ job, onClick }) => (
            <motion.div
                layoutId={`card-${job.id}`}
                onClick={() => onClick(job)}
                className="glass-card p-7 rounded-2xl cursor-pointer relative overflow-hidden group"
            >
                {job.isNew && (
                    <div className="absolute top-0 right-0 bg-primary-600 text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg z-20">
                        NEW
                    </div>
                )}
                {job.isUrgent && (
                    <div className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg z-20">
                        URGENT
                    </div>
                )}

                <div className="flex items-start gap-5">
                    <div className="relative">
                        <img src={job.logo} alt={job.company} className="w-16 h-16 rounded-xl object-cover border border-slate-200 dark:border-white/10" />
                        <div className="absolute -bottom-2 -right-2 bg-green-500 w-5 h-5 rounded-full border-4 border-white dark:border-[#0f0e17]"></div>
                    </div>
                    <div className="flex-1">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{job.title}</h3>
                        <p className="text-slate-600 dark:text-gray-400 text-sm mt-1 font-medium">{job.company}</p>
                        
                        <div className="flex flex-wrap gap-2 mt-4">
                            {job.tags.slice(0, 3).map((tag, idx) => (
                                <span key={idx} className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 text-xs text-slate-700 dark:text-gray-300">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div className="text-right hidden sm:block">
                        <div className="text-lg font-bold text-slate-900 dark:text-white">{job.salary}</div>
                        <div className="text-xs text-slate-500 dark:text-gray-500 mt-1">{job.posted}</div>
                    </div>
                </div>

                <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-100 dark:border-white/5">
                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-gray-400">
                        <i className="fas fa-map-marker-alt text-primary-500"></i> {job.location}
                    </div>
                    <div className="flex -space-x-2">
                         {[...Array(3)].map((_, i) => (
                            <div key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-[#0f0e17] bg-slate-300 dark:bg-gray-800"></div>
                        ))}
                    </div>
                </div>
            </motion.div>
        );
