'use client';

import React from 'react';
import { GifObject } from '@/types/gif';
import GifCard from './GifCard';

interface GifGridProps {
    gifs: GifObject[];
    onGifClick: (gif: GifObject) => void;
}

export default function GifGrid({ gifs, onGifClick }: GifGridProps) {
    if (gifs.length === 0) {
        return null;
    }

    return (
        <div className="w-full max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-auto">
                {gifs.map((gif, index) => (
                    <div
                        key={`${gif.id}-${index}`}
                        className="animate-fadeIn"
                        style={{
                            animationDelay: `${index * 0.05}s`,
                            animationFillMode: 'both',
                        }}
                    >
                        <GifCard gif={gif} onClick={onGifClick} />
                    </div>
                ))}
            </div>
        </div>
    );
}
