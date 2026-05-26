import React from 'react';

const SearchBar = ({ 
    searchQuery, 
    setSearchQuery, 
    searchMethod, 
    setSearchMethod, 
    onSort, 
    isSorting, 
    isSearching,
    stats 
}) => {
    return (
        <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 rounded-2xl p-4 sm:p-6 shadow-2xl transition-all duration-300">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
                
                {/* Search Input */}
                <div className="relative flex-1">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                        <svg className="h-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                        </svg>
                    </div>
                    <input
                        type="text"
                        placeholder="Search contact by name or phone number..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-slate-950/60 border border-slate-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-slate-100 placeholder-slate-500 rounded-xl outline-none transition-all duration-200"
                    />
                    {searchQuery && (
                        <button 
                            onClick={() => setSearchQuery('')}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-slate-300 transition-colors"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>
                    )}
                </div>

                {/* DSA Configuration Toggles */}
                <div className="flex flex-wrap items-center gap-3">
                    
                    {/* Search Method Selector */}
                    <div className="flex items-center bg-slate-950/80 p-1.5 rounded-xl border border-slate-800">
                        <button
                            onClick={() => setSearchMethod('linear')}
                            className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-all duration-200 ${
                                searchMethod === 'linear'
                                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                                    : 'text-slate-400 hover:text-slate-200'
                            }`}
                        >
                            Linear Search <span className="opacity-60 font-mono text-[10px]">O(N)</span>
                        </button>
                        <button
                            onClick={() => setSearchMethod('binary')}
                            className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-all duration-200 ${
                                searchMethod === 'binary'
                                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                                    : 'text-slate-400 hover:text-slate-200'
                            }`}
                            title="Sorts automatically via C++ Merge Sort, then uses Binary Search O(log N)"
                        >
                            Binary Search <span className="opacity-60 font-mono text-[10px]">O(log N)</span>
                        </button>
                    </div>

                    {/* Sort Contacts Button */}
                    <button
                        onClick={onSort}
                        disabled={isSorting}
                        className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold px-4.5 py-3 rounded-xl shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/20 active:scale-[0.98] transition-all duration-200"
                    >
                        {isSorting ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                <span>Sorting...</span>
                            </>
                        ) : (
                            <>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12"></path>
                                </svg>
                                <span>C++ Merge Sort</span>
                            </>
                        )}
                    </button>
                </div>

            </div>

            {/* Performance Stats Banner */}
            {stats && stats.executionTimeMs !== undefined && (
                <div className="mt-3.5 flex items-center justify-between bg-slate-950/40 border border-slate-800/50 rounded-xl px-4 py-2.5 text-xs text-slate-400">
                    <div className="flex items-center space-x-2">
                        <span className="flex h-2 w-2 relative">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                        </span>
                        <span>Engine: <strong className="text-slate-300">{stats.engine}</strong></span>
                    </div>
                    <div className="flex items-center space-x-4">
                        <span>Matches: <strong className="text-slate-300">{stats.count}</strong></span>
                        <span>Time: <strong className="text-indigo-400">{stats.executionTimeMs} ms</strong></span>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SearchBar;
