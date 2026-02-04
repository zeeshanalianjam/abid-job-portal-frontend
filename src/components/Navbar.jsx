export  const Navbar = ({ onHomeClick, theme, toggleTheme }) => (
            <nav className="fixed top-0 w-full z-50 glass-panel border-b-0">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        <div className="flex items-center cursor-pointer group" onClick={onHomeClick}>
                            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-400 rounded-xl flex items-center justify-center text-white font-bold text-xl mr-3 shadow-lg shadow-primary-500/30 group-hover:scale-110 transition-transform">
                                A
                            </div>
                            <span className="text-xl font-bold tracking-wide text-slate-800 dark:text-white">
                                Abid<span className="font-light text-slate-500 dark:text-gray-400">JobPortal</span>
                            </span>
                        </div>
                        <div className="hidden md:flex items-center space-x-6">
                            <a href="#" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-white transition-colors">Find Jobs</a>
                            <a href="#" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-white transition-colors">Companies</a>
                            
                            {/* Theme Toggle Button */}
                            <button 
                                onClick={toggleTheme}
                                className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-yellow-400 transition-colors border border-slate-200 dark:border-white/10"
                            >
                                {theme === 'dark' ? <i className="fas fa-sun"></i> : <i className="fas fa-moon"></i>}
                            </button>

                            <button className="bg-slate-800 dark:bg-white/10 hover:bg-slate-700 dark:hover:bg-white/20 text-white dark:text-white text-sm font-medium px-5 py-2.5 rounded-full border border-slate-200 dark:border-white/10 transition-all backdrop-blur-md">
                                Sign In
                            </button>
                            <button className="bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-500 hover:to-accent-500 text-white text-sm font-bold px-5 py-2.5 rounded-full shadow-lg shadow-primary-600/25 transition-all transform hover:-translate-y-0.5">
                                Post a Job
                            </button>
                        </div>
                    </div>
                </div>
            </nav>
        );