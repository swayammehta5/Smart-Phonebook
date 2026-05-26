import React, { useState } from 'react';
import ContactCard from './ContactCard';

const ContactList = ({ 
    contacts, 
    onEditContact, 
    onDeleteContact, 
    duplicates, 
    searchQuery 
}) => {
    const [selectedLetter, setSelectedLetter] = useState('ALL');

    // Letters array for alphabetical quick index filter
    const letters = ['ALL', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];

    // Filter contacts by starting letter if not 'ALL'
    const filteredContacts = contacts.filter(contact => {
        if (selectedLetter === 'ALL') return true;
        return contact.name && contact.name.trim().toUpperCase().startsWith(selectedLetter);
    });

    return (
        <div className="space-y-6">
            
            {/* Alphabetical Quick Filter Index Bar (Bonus Feature!) */}
            <div className="bg-slate-900/40 border border-slate-800/60 rounded-2xl p-3 shadow-md">
                <div className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 px-1.5">
                    Alphabetical Directory Filter
                </div>
                <div className="flex items-center gap-1 overflow-x-auto pb-1.5 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
                    {letters.map((letter) => {
                        // Count how many contacts match this specific letter index
                        const count = contacts.filter(c => {
                            if (letter === 'ALL') return true;
                            return c.name && c.name.trim().toUpperCase().startsWith(letter);
                        }).length;

                        return (
                            <button
                                key={letter}
                                onClick={() => setSelectedLetter(letter)}
                                className={`flex-shrink-0 px-3 py-1.5 text-xs font-bold rounded-lg border transition-all duration-200 ${
                                    selectedLetter === letter
                                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-transparent shadow shadow-indigo-500/20'
                                        : count > 0 
                                            ? 'bg-slate-800/80 hover:bg-slate-800 text-slate-300 border-slate-700/60 hover:border-slate-600'
                                            : 'bg-slate-950/40 text-slate-600 border-slate-900/60 cursor-not-allowed opacity-55'
                                }`}
                                disabled={count === 0 && letter !== 'ALL'}
                            >
                                <span>{letter}</span>
                                {count > 0 && letter !== 'ALL' && (
                                    <span className="ml-1 text-[9px] px-1 bg-slate-950/40 text-slate-300 rounded">
                                        {count}
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Grid display of Contacts */}
            {filteredContacts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredContacts.map(contact => (
                        <ContactCard
                            key={contact.id}
                            contact={contact}
                            onEdit={onEditContact}
                            onDelete={onDeleteContact}
                            isDuplicate={duplicates.has(contact.phone)}
                            searchQuery={searchQuery}
                        />
                    ))}
                </div>
            ) : (
                /* Beautiful empty state banner */
                <div className="bg-slate-900/20 border border-dashed border-slate-800 rounded-2xl py-12 px-6 flex flex-col items-center justify-center text-center animate-fade-in">
                    <div className="w-16 h-16 rounded-full bg-slate-950 flex items-center justify-center mb-4 text-slate-600 border border-slate-800">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                        </svg>
                    </div>
                    <h3 className="text-lg font-bold text-slate-300 mb-1">
                        No contacts found
                    </h3>
                    <p className="text-sm text-slate-500 max-w-sm">
                        {selectedLetter !== 'ALL'
                            ? `There are no contacts listed under the directory letter "${selectedLetter}". Try checking another tab.`
                            : "Your phonebook is currently empty. Use the create contact form to populate your Smart Phonebook list."}
                    </p>
                    {selectedLetter !== 'ALL' && (
                        <button
                            onClick={() => setSelectedLetter('ALL')}
                            className="mt-4 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 rounded-xl border border-slate-700/50 transition-colors"
                        >
                            Reset Directory Filter
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};

export default ContactList;
