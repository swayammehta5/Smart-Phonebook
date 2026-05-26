import React from 'react';

const Navbar = ({ totalContacts }) => {
    return (
        <nav className="backdrop-blur-md bg-slate-900/90 sticky top-0 z-50 border-b border-slate-800 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 sm:h-20">
                    {/* Logo Area */}
                    <div className="flex items-center space-x-3">
                        <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-600 shadow-lg shadow-indigo-500/30 transition-transform duration-300 hover:rotate-6">
                            {/* Phonebook Icon */}
                            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                            </svg>
                        </div>
                        <div>
                            <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400 bg-clip-text text-transparent tracking-tight">
                                Smart Phonebook
                            </span>
                            <span className="hidden sm:inline-block ml-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                                DSA Engine v1.0
                            </span>
                        </div>
                    </div>

                    {/* Right-Side Badges */}
                    <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2 bg-slate-800/80 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl border border-slate-700/50 backdrop-blur">
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                            <span className="text-xs sm:text-sm font-medium text-slate-300">DSA Active</span>
                        </div>
                        <div className="relative group flex items-center space-x-1 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl border border-indigo-500/20">
                            <span className="text-xs sm:text-sm font-medium text-indigo-300">Total Contacts</span>
                            <span className="ml-1.5 flex items-center justify-center bg-indigo-600 text-white font-bold text-xs px-2 py-0.5 rounded-md shadow-indigo-500/20 animate-none">
                                {totalContacts}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
