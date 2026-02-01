'use client';

import React from 'react';

interface EmptyStateProps {
    type: 'initial' | 'no-results' | 'error';
    query?: string;
    message?: string;
}

export default function EmptyState({ type, query, message }: EmptyStateProps) {
    const getContent = () => {
        switch (type) {
            case 'initial':
                return {
                    emoji: '🔍',
                    title: 'Search for GIFs',
                    description: 'Enter a keyword above to discover amazing GIFs',
                };
            case 'no-results':
                return {
                    emoji: '😕',
                    title: 'No GIFs Found',
                    description: query
                        ? `No results found for "${query}". Try a different search term.`
                        : 'No results found. Try a different search term.',
                };
            case 'error':
                return {
                    emoji: '⚠️',
                    title: 'Oops! Something went wrong',
                    description: message || 'Failed to load GIFs. Please try again later.',
                };
        }
    };

    const content = getContent();

    return (
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
            <div className="text-7xl mb-6 animate-bounce">{content.emoji}</div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                {content.title}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-md">
                {content.description}
            </p>
        </div>
    );
}
