'use client';

import React, { useState, useCallback } from 'react';
import { debounce } from '@/lib/utils';

interface SearchBarProps {
    onSearch: (query: string) => void;
    isLoading?: boolean;
}

export default function SearchBar({ onSearch, isLoading = false }: SearchBarProps) {
    const [query, setQuery] = useState('');

    // Debounced search function
    const debouncedSearch = useCallback(
        debounce((searchQuery: string) => {
            onSearch(searchQuery);
        }, 300),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        []
    );

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setQuery(value);
        debouncedSearch(value);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSearch(query);
    };

    const handleClear = () => {
        setQuery('');
        onSearch('');
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto">
            <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
                <div className="relative flex items-center bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                    {/* Search Icon */}
                    <div className="pl-6 pr-3 text-gray-400">
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                            />
                        </svg>
                    </div>

                    {/* Input Field */}
                    <input
                        type="text"
                        value={query}
                        onChange={handleInputChange}
                        placeholder="Search for GIFs..."
                        className="flex-1 py-5 px-2 text-lg bg-transparent text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none"
                        aria-label="Search for GIFs"
                        autoComplete="off"
                    />

                    {/* Loading Indicator or Clear Button */}
                    {isLoading ? (
                        <div className="pr-6 pl-3">
                            <div className="w-5 h-5 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                        </div>
                    ) : query ? (
                        <button
                            type="button"
                            onClick={handleClear}
                            className="pr-6 pl-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                            aria-label="Clear search"
                        >
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        </button>
                    ) : null}
                </div>
            </div>
        </form>
    );
}
