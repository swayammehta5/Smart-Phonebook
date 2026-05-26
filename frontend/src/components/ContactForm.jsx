import React, { useState, useEffect } from 'react';

const ContactForm = ({ onAddContact, onUpdateContact, editingContact, setEditingContact }) => {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (editingContact) {
            setName(editingContact.name);
            setPhone(editingContact.phone);
            setError('');
        } else {
            setName('');
            setPhone('');
        }
    }, [editingContact]);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (!name.trim()) {
            setError('Contact name is required.');
            return;
        }

        if (!phone.trim()) {
            setError('Phone number is required.');
            return;
        }

        // Basic phone number format check: digits, dashes, spaces, and optional + sign
        const phoneRegex = /^[+]?[0-9\s-]{3,15}$/;
        if (!phoneRegex.test(phone.trim())) {
            setError('Please enter a valid phone number format.');
            return;
        }

        const contactData = {
            name: name.trim(),
            phone: phone.trim()
        };

        if (editingContact) {
            onUpdateContact(editingContact.id, contactData);
        } else {
            onAddContact(contactData);
            // Clear fields only on successful add
            setName('');
            setPhone('');
        }
    };

    const handleCancel = () => {
        setEditingContact(null);
        setName('');
        setPhone('');
        setError('');
    };

    return (
        <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 rounded-2xl p-6 shadow-2xl relative overflow-hidden transition-all duration-300">
            {/* Indigo top border highlight */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500"></div>

            <h2 className="text-xl font-bold text-slate-100 mb-5 flex items-center space-x-2">
                <span className="w-2.5 h-6 rounded-md bg-gradient-to-b from-blue-500 to-indigo-500"></span>
                <span>{editingContact ? 'Edit Contact' : 'Create New Contact'}</span>
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Error Banner */}
                {error && (
                    <div className="bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs sm:text-sm px-3.5 py-2.5 rounded-xl flex items-center space-x-2 animate-shake">
                        <svg className="w-4 h-4 text-rose-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                        </svg>
                        <span>{error}</span>
                    </div>
                )}

                {/* Name Input */}
                <div>
                    <label htmlFor="name-input" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                        Contact Name
                    </label>
                    <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                            </svg>
                        </span>
                        <input
                            id="name-input"
                            type="text"
                            placeholder="e.g. John Doe"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-950/60 border border-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-slate-200 placeholder-slate-600 rounded-xl outline-none transition-all duration-200"
                        />
                    </div>
                </div>

                {/* Phone Input */}
                <div>
                    <label htmlFor="phone-input" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                        Phone Number
                    </label>
                    <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                            </svg>
                        </span>
                        <input
                            id="phone-input"
                            type="text"
                            placeholder="e.g. +1 234 567 8900"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-950/60 border border-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-slate-200 placeholder-slate-600 rounded-xl outline-none transition-all duration-200"
                        />
                    </div>
                </div>

                {/* Buttons Group */}
                <div className="flex space-x-3 pt-2">
                    <button
                        type="submit"
                        className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold py-2.5 rounded-xl shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/20 active:scale-[0.98] transition-all duration-200"
                    >
                        {editingContact ? 'Update Contact' : 'Add Contact'}
                    </button>
                    {(editingContact || name || phone) && (
                        <button
                            type="button"
                            onClick={handleCancel}
                            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-xl border border-slate-700/50 transition-colors duration-200"
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default ContactForm;
