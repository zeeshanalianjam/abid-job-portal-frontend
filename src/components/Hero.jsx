import React from "react";
import { motion } from "framer-motion";

export const Hero = ({ setSearchTerm }) => {
            return (
                <div className="relative pt-32 pb-24 lg:pt-48 lg:pb-32 overflow-hidden">
                    {/* Background Image with Dynamic Overlay */}
                    <div className="absolute inset-0 z-0">
                        <div className="absolute inset-0 bg-hero-pattern bg-cover bg-center bg-fixed opacity-40 transition-opacity duration-500"></div>
                        {/* Light Mode Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-slate-50/80 to-slate-50 dark:from-[#030014] dark:via-[#030014]/80 dark:to-[#030014] transition-colors duration-300"></div>
                    </div>

                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="inline-block py-1 px-3 rounded-full bg-primary-100 dark:bg-white/5 border border-primary-200 dark:border-white/10 text-primary-700 dark:text-primary-400 text-xs font-semibold tracking-wider uppercase mb-6 backdrop-blur-md transition-colors">
                                #1 Premium Job Platform
                            </span>
                            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 leading-tight transition-colors">
                                Find your <span className="text-gradient">Dream Job</span> <br /> in the Metaverse
                            </h1>
                            <p className="mt-4 text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-12 font-light transition-colors">
                                Explore thousands of opportunities from the world's most innovative companies. Remote, Hybrid, and Onsite roles available now.
                            </p>
                        </motion.div>

                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="max-w-4xl mx-auto"
                        >
                            <div className="glass-panel p-2 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-primary-900/20 flex flex-col md:flex-row gap-2">
                                <div className="flex-1 flex items-center px-6 bg-white/50 dark:bg-white/5 rounded-xl border border-transparent focus-within:border-primary-500/50 transition-colors">
                                    <i className="fas fa-search text-slate-400 dark:text-gray-400 mr-4"></i>
                                    <input 
                                        type="text" 
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        placeholder="Job title, keywords, or company" 
                                        className="w-full bg-transparent border-none focus:ring-0 text-slate-900 dark:text-white placeholder-slate-400 h-14 text-lg"
                                    />
                                </div>
                                <div className="flex-1 flex items-center px-6 bg-white/50 dark:bg-white/5 rounded-xl border border-transparent focus-within:border-primary-500/50 transition-colors">
                                    <i className="fas fa-map-marker-alt text-slate-400 dark:text-gray-400 mr-4"></i>
                                    <input 
                                        type="text" 
                                        placeholder="Location" 
                                        className="w-full bg-transparent border-none focus:ring-0 text-slate-900 dark:text-white placeholder-slate-400 h-14 text-lg"
                                    />
                                </div>
                                <button className="bg-gradient-to-r from-primary-600 to-accent-600 text-white font-bold py-4 px-10 rounded-xl hover:shadow-lg hover:shadow-primary-500/40 transition-all flex items-center justify-center gap-2">
                                    Search
                                </button>
                            </div>
                            
                            <div className="flex justify-center gap-6 mt-8 text-sm text-slate-500 dark:text-slate-400">
                                <span>Trending: <a href="#" className="text-primary-600 dark:text-primary-400 ml-1 transition">Design</a>,</span>
                                <span><a href="#" className="text-primary-600 dark:text-primary-400 transition">Engineering</a>,</span>
                                <span><a href="#" className="text-primary-600 dark:text-primary-400 transition">Marketing</a></span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            );
        };