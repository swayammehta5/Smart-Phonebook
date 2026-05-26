import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';

const API_BASE_URL = 'http://localhost:5000/api/contacts';

function App() {
    const [contacts, setContacts] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchMethod, setSearchMethod] = useState('linear');
    const [editingContact, setEditingContact] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isSorting, setIsSorting] = useState(false);
    
    // Performance Benchmark Stats from C++ Engine
    const [stats, setStats] = useState(null);

    // Toast Alert Notification state
    const [toast, setToast] = useState(null);

    // Trigger toast notification helper
    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 4000);
    };

    // Calculate duplicates on the fly (by identical phone number)
    const phoneCounts = {};
    contacts.forEach(c => {
        if (c.phone) {
            const p = c.phone.trim();
            phoneCounts[p] = (phoneCounts[p] || 0) + 1;
        }
    });
    const duplicatesSet = new Set(
        Object.keys(phoneCounts).filter(phone => phoneCounts[phone] > 1)
    );

    // Fetch contacts (supports debounced searches and basic fetches)
    const fetchContacts = async (query = '', method = 'linear') => {
        setLoading(true);
        try {
            let url = API_BASE_URL;
            if (query.trim()) {
                url = `${API_BASE_URL}/search?query=${encodeURIComponent(query.trim())}&method=${method}`;
            }

            const response = await fetch(url);
            const resData = await response.json();

            if (resData.success) {
                setContacts(resData.data);
                
                // If a query was searched, display C++ benchmark timing stats
                if (query.trim() && resData.executionTimeMs !== undefined) {
                    setStats({
                        engine: resData.engine,
                        count: resData.count,
                        executionTimeMs: resData.executionTimeMs
                    });
                } else {
                    setStats(null); // Clear stats for standard non-search fetch
                }
            } else {
                showToast(resData.message || 'Failed to load contacts.', 'error');
            }
        } catch (err) {
            showToast('Unable to reach backend API server.', 'error');
            console.error('Error fetching contacts:', err);
        } finally {
            setLoading(false);
        }
    };

    // Debounced Search trigger
    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            fetchContacts(searchQuery, searchMethod);
        }, 300); // 300ms debounce buffer

        return () => clearTimeout(delayDebounceFn);
    }, [searchQuery, searchMethod]);

    // Create a new contact
    const handleAddContact = async (contactData) => {
        setLoading(true);
        try {
            const response = await fetch(API_BASE_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(contactData)
            });
            const resData = await response.json();

            if (resData.success) {
                showToast(`Contact "${contactData.name}" successfully added!`);
                // Clear search and refresh list
                setSearchQuery('');
                fetchContacts();
            } else {
                showToast(resData.message || 'Failed to add contact.', 'error');
                setLoading(false);
            }
        } catch (err) {
            showToast('API request failed. Contact not added.', 'error');
            setLoading(false);
        }
    };

    // Update an existing contact
    const handleUpdateContact = async (id, contactData) => {
        setLoading(true);
        try {
            const response = await fetch(`${API_BASE_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(contactData)
            });
            const resData = await response.json();

            if (resData.success) {
                showToast(`Contact "${contactData.name}" updated!`);
                setEditingContact(null);
                // Refresh list
                fetchContacts(searchQuery, searchMethod);
            } else {
                showToast(resData.message || 'Failed to update contact.', 'error');
                setLoading(false);
            }
        } catch (err) {
            showToast('API request failed. Update aborted.', 'error');
            setLoading(false);
        }
    };

    // Delete contact
    const handleDeleteContact = async (id) => {
        setLoading(true);
        try {
            const response = await fetch(`${API_BASE_URL}/${id}`, {
                method: 'DELETE'
            });
            const resData = await response.json();

            if (resData.success) {
                showToast(`Contact successfully deleted.`, 'warning');
                if (editingContact && editingContact.id === id) {
                    setEditingContact(null);
                }
                fetchContacts(searchQuery, searchMethod);
            } else {
                showToast(resData.message || 'Failed to delete contact.', 'error');
                setLoading(false);
            }
        } catch (err) {
            showToast('API request failed. Deletion aborted.', 'error');
            setLoading(false);
        }
    };

    // Sort contacts using C++ Merge Sort
    const handleSortContacts = async () => {
        setIsSorting(true);
        showToast('Sorting contacts using C++ Merge Sort...', 'info');
        try {
            const response = await fetch(`${API_BASE_URL}/sort`);
            const resData = await response.json();

            if (resData.success) {
                setContacts(resData.data);
                showToast(`Contacts sorted alphabetically in ${resData.executionTimeMs} ms!`);
                setStats({
                    engine: resData.engine,
                    count: resData.count,
                    executionTimeMs: resData.executionTimeMs
                });
            } else {
                showToast(resData.message || 'C++ sorting failed.', 'error');
            }
        } catch (err) {
            showToast('API sorting request failed.', 'error');
        } finally {
            setIsSorting(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col antialiased selection:bg-indigo-500/30 selection:text-indigo-200">
            {/* Global Navbar */}
            <Navbar totalContacts={contacts.length} />

            {/* Notification Toasts */}
            {toast && (
                <div className="fixed bottom-5 right-5 z-50 flex items-center space-x-3 bg-slate-900 border border-slate-800 px-4.5 py-3 rounded-2xl shadow-2xl animate-slide-in max-w-sm">
                    {toast.type === 'success' && (
                        <div className="w-5 h-5 rounded-md bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">✓</div>
                    )}
                    {toast.type === 'error' && (
                        <div className="w-5 h-5 rounded-md bg-rose-500/20 text-rose-400 flex items-center justify-center font-bold text-xs">!</div>
                    )}
                    {toast.type === 'warning' && (
                        <div className="w-5 h-5 rounded-md bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs">⚠</div>
                    )}
                    {toast.type === 'info' && (
                        <div className="w-5 h-5 rounded-md bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-xs">i</div>
                    )}
                    <span className="text-xs sm:text-sm font-semibold text-slate-200">{toast.message}</span>
                </div>
            )}

            {/* Main Layout Body */}
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6 sm:space-y-8">
                
                {/* Benchmark Header Intro */}
                <div className="text-center sm:text-left space-y-2">
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                        Phonebook Management System
                    </h1>
                    <p className="text-sm sm:text-base text-slate-400 max-w-2xl">
                        An advanced, resume-grade full-stack phone directory showcasing high-performance Data Structures & Algorithms (DSA) executed in compiled native C++.
                    </p>
                </div>

                {/* Grid with Search bar on top and main layout below */}
                <div className="space-y-6">
                    <SearchBar 
                        searchQuery={searchQuery} //current input
                        setSearchQuery={setSearchQuery} //update input
                        searchMethod={searchMethod}
                        setSearchMethod={setSearchMethod} //change method
                        onSort={handleSortContacts}//call C++ sort
                        isSorting={isSorting}//show loading
                        isSearching={loading && searchQuery !== ''}//show search spinner
                        stats={stats}//show performance
                    />

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
                        {/* Creation / Edit Form (Col span 1) */}
                        <div className="lg:sticky lg:top-24">
                            <ContactForm
                                onAddContact={handleAddContact}
                                onUpdateContact={handleUpdateContact}
                                editingContact={editingContact}
                                setEditingContact={setEditingContact}
                            />
                        </div>

                        {/* Contacts Grid Listing (Col span 2) */}
                        <div className="lg:col-span-2 space-y-4">
                            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                                <h2 className="text-lg font-bold text-slate-300 flex items-center space-x-2">
                                    <span>Contacts List</span>
                                    {loading && (
                                        <svg className="animate-spin h-4.5 w-4.5 text-indigo-500" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                    )}
                                </h2>
                                <span className="text-xs text-slate-500 font-mono">
                                    Showing {contacts.length} entries
                                </span>
                            </div>

                            <ContactList 
                                contacts={contacts}
                                onEditContact={setEditingContact}
                                onDeleteContact={handleDeleteContact}
                                duplicates={duplicatesSet}
                                searchQuery={searchQuery}
                            />
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default App;
