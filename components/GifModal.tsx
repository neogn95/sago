'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { GifObject } from '@/types/gif';

interface GifModalProps {
    gif: GifObject | null;
    isOpen: boolean;
    onClose: () => void;
}

export default function GifModal({ gif, isOpen, onClose }: GifModalProps) {
    // Handle Escape key to close modal
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            // Prevent body scroll when modal is open
            document.body.style.overflow = 'hidden';
        }

        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose]);

    if (!isOpen || !gif) {
        return null;
    }

    const handleBackdropClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(gif.url);
            alert('Link copied to clipboard!');
        } catch (err) {
            console.error('Failed to copy link:', err);
        }
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
            onClick={handleBackdropClick}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
        >
            <div className="relative max-w-5xl w-full max-h-[90vh] bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden animate-scaleIn">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors duration-200"
                    aria-label="Close modal"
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

                {/* Modal Content */}
                <div className="flex flex-col md:flex-row">
                    {/* GIF Display */}
                    <div className="flex-1 bg-gray-100 dark:bg-gray-800 flex items-center justify-center p-8">
                        <div className="relative max-w-full max-h-[70vh]">
                            <Image
                                src={gif.images.original.url}
                                alt={gif.title || 'GIF'}
                                width={parseInt(gif.images.original.width)}
                                height={parseInt(gif.images.original.height)}
                                className="max-w-full max-h-[70vh] object-contain rounded-lg"
                                unoptimized
                                priority
                            />
                        </div>
                    </div>

                    {/* GIF Info Sidebar */}
                    <div className="w-full md:w-80 p-6 flex flex-col gap-4">
                        <div>
                            <h2
                                id="modal-title"
                                className="text-2xl font-bold text-gray-900 dark:text-white mb-2"
                            >
                                {gif.title || 'Untitled GIF'}
                            </h2>
                            {gif.username && (
                                <p className="text-gray-600 dark:text-gray-400">
                                    by <span className="font-semibold">{gif.username}</span>
                                </p>
                            )}
                        </div>

                        {/* Stats */}
                        <div className="flex gap-4 text-sm text-gray-600 dark:text-gray-400">
                            <div>
                                <span className="font-semibold">Size:</span>{' '}
                                {gif.images.original.width} × {gif.images.original.height}
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col gap-3 mt-auto">
                            <button
                                onClick={handleCopyLink}
                                className="w-full py-3 px-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
                            >
                                📋 Copy Link
                            </button>
                            <a
                                href={gif.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full py-3 px-4 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-semibold rounded-lg transition-colors duration-200 text-center"
                            >
                                🔗 View on Giphy
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
