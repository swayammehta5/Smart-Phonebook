import React, { useState } from 'react';

// Utility to generate a consistent avatar color based on the first letter of the name
const getAvatarColor = (name) => {
    const char = name.trim().charAt(0).toUpperCase();
    if (char >= 'A' && char <= 'D') return 'from-blue-600 to-indigo-600 text-blue-100 shadow-blue-500/20';
    if (char >= 'E' && char <= 'H') return 'from-indigo-600 to-violet-600 text-indigo-100 shadow-indigo-500/20';
    if (char >= 'I' && char <= 'L') return 'from-violet-600 to-purple-600 text-violet-100 shadow-violet-500/20';
    if (char >= 'M' && char <= 'P') return 'from-purple-600 to-pink-600 text-purple-100 shadow-purple-500/20';
    if (char >= 'Q' && char <= 'T') return 'from-pink-600 to-rose-600 text-pink-100 shadow-pink-500/20';
    if (char >= 'U' && char <= 'Y') return 'from-emerald-600 to-teal-600 text-emerald-100 shadow-emerald-500/20';
    return 'from-slate-600 to-slate-700 text-slate-100 shadow-slate-500/20';
};

// Utility to highlight search query substrings in contact cards
const highlightText = (text, highlight) => {
    if (!highlight || !highlight.trim()) {
        return <span>{text}</span>;
    }
    const regex = new RegExp(`(${highlight.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);
    return (
        <span>
            {parts.map((part, i) => 
                regex.test(part) ? (
                    <mark key={i} className="bg-yellow-400/30 text-yellow-200 rounded px-0.5 font-semibold">
                        {part}
                    </mark>
                ) : (
                    part
                )
            )}
        </span>
    );
};

const ContactCard = ({ contact, onEdit, onDelete, isDuplicate, searchQuery }) => {
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    const firstLetter = contact.name ? contact.name.trim().charAt(0).toUpperCase() : '?';
    const avatarGradientClass = getAvatarColor(contact.name || '');

    return (
        <div className="relative group bg-slate-900/40 hover:bg-slate-900/70 border border-slate-800/60 hover:border-indigo-500/40 rounded-2xl p-5 shadow-lg hover:shadow-indigo-500/5 hover:scale-[1.02] duration-300 transition-all flex items-center justify-between overflow-hidden">
            
            {/* Main Contact Content */}
            <div className="flex items-center space-x-4 z-10">
                {/* Avatar Badge */}
                <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-tr ${avatarGradientClass} flex items-center justify-center font-bold text-lg sm:text-xl shadow-md transition-transform duration-300 group-hover:scale-105`}>
                    {firstLetter}
                </div>
                
                {/* Text Metadata */}
                <div className="flex flex-col space-y-1">
                    <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                        <h3 className="font-bold text-slate-100 text-base sm:text-lg tracking-tight truncate max-w-[150px] sm:max-w-[200px]">
                            {highlightText(contact.name, searchQuery)}
                        </h3>
                        
                        {/* Duplicate Alert */}
                        {isDuplicate && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-300 border border-amber-500/20 shadow-sm animate-pulse">
                                ⚠️ Duplicate
                            </span>
                        )}
                    </div>
                    
                    <p className="text-xs sm:text-sm text-slate-400 font-mono flex items-center space-x-1">
                        <svg className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                        </svg>
                        <span>{highlightText(contact.phone, searchQuery)}</span>
                    </p>
                </div>
            </div>

            {/* Standard Action Buttons */}
            {!showDeleteConfirm && (
                <div className="flex items-center space-x-1.5 opacity-80 group-hover:opacity-100 transition-opacity z-10">
                    <button
                        onClick={() => onEdit(contact)}
                        className="p-2 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-xl transition-all duration-200"
                        title="Edit Contact"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 00-2 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                        </svg>
                    </button>
                    <button
                        onClick={() => setShowDeleteConfirm(true)}
                        className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all duration-200"
                        title="Delete Contact"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                        </svg>
                    </button>
                </div>
            )}

            {/* Delete Confirmation Overlay (Satisfies confirmation before delete requirement) */}
            {showDeleteConfirm && (
                <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm z-20 flex items-center justify-center space-x-3.5 px-4 animate-fade-in">
                    <span className="text-xs sm:text-sm font-semibold text-slate-200">Delete?</span>
                    <button
                        onClick={() => {
                            onDelete(contact.id);
                            setShowDeleteConfirm(false);
                        }}
                        className="bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow shadow-rose-600/20 transition-all duration-200"
                    >
                        Confirm
                    </button>
                    <button
                        onClick={() => setShowDeleteConfirm(false)}
                        className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold px-3 py-1.5 rounded-lg border border-slate-700/50 transition-all duration-200"
                    >
                        Cancel
                    </button>
                </div>
            )}
        </div>
    );
};

export default ContactCard;
