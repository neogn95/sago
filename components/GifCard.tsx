'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { GifObject } from '@/types/gif';

interface GifCardProps {
    gif: GifObject;
    onClick: (gif: GifObject) => void;
}

export default function GifCard({ gif, onClick }: GifCardProps) {
    const [isLoaded, setIsLoaded] = useState(false);
    const [hasError, setHasError] = useState(false);

    const handleClick = () => {
        onClick(gif);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick(gif);
        }
    };

    if (hasError) {
        return (
            <div className="aspect-square bg-gray-200 dark:bg-gray-800 rounded-xl flex items-center justify-center">
                <span className="text-gray-400 text-sm">Failed to load</span>
            </div>
        );
    }

    return (
        <div
            className="group relative overflow-hidden rounded-xl cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            onClick={handleClick}
            onKeyDown={handleKeyDown}
            role="button"
            tabIndex={0}
            aria-label={`View ${gif.title || 'GIF'}`}
        >
            {/* Skeleton Loading State */}
            {!isLoaded && (
                <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 animate-pulse"></div>
            )}

            {/* GIF Image */}
            <div className="relative aspect-square">
                <Image
                    src={gif.images.fixed_height.url}
                    alt={gif.title || 'GIF'}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={`object-cover transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'
                        }`}
                    onLoad={() => setIsLoaded(true)}
                    onError={() => setHasError(true)}
                    unoptimized // GIFs need unoptimized to maintain animation
                />
            </div>

            {/* Gradient Border Effect on Hover - Positioned behind */}
            <div className="absolute -inset-1 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none -z-10">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 blur-md"></div>
            </div>

            {/* Hover Overlay with Text - Positioned on top */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 z-10">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-white font-semibold text-sm line-clamp-2">
                        {gif.title || 'Untitled GIF'}
                    </h3>
                    {gif.username && (
                        <p className="text-gray-300 text-xs mt-1">by {gif.username}</p>
                    )}
                </div>
            </div>
        </div>
    );
}
