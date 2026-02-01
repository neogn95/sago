'use client';

import React, { useState, useEffect } from 'react';
import { GifObject } from '@/types/gif';
import { searchGifs, getTrendingGifs } from '@/lib/giphy';
import SearchBar from '@/components/SearchBar';
import GifGrid from '@/components/GifGrid';
import GifModal from '@/components/GifModal';
import LoadingSpinner from '@/components/LoadingSpinner';
import EmptyState from '@/components/EmptyState';

export default function Home() {
  const [gifs, setGifs] = useState<GifObject[]>([]);
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedGif, setSelectedGif] = useState<GifObject | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  const LIMIT = 25;

  // Load trending GIFs on initial mount
  useEffect(() => {
    loadTrendingGifs();
  }, []);

  const loadTrendingGifs = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await getTrendingGifs(LIMIT, 0);
      setGifs(response.data);
      setOffset(LIMIT);
      setHasMore(response.data.length === LIMIT);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load trending GIFs');
      console.error('Error loading trending GIFs:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = async (searchQuery: string) => {
    setQuery(searchQuery);
    setOffset(0);
    setError(null);

    // If query is empty, load trending GIFs
    if (!searchQuery.trim()) {
      loadTrendingGifs();
      return;
    }

    setIsLoading(true);
    try {
      const response = await searchGifs(searchQuery, LIMIT, 0);
      setGifs(response.data);
      setOffset(LIMIT);
      setHasMore(response.data.length === LIMIT);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search GIFs');
      console.error('Error searching GIFs:', err);
      setGifs([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadMore = async () => {
    if (isLoading || !hasMore) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = query.trim()
        ? await searchGifs(query, LIMIT, offset)
        : await getTrendingGifs(LIMIT, offset);

      setGifs((prevGifs) => [...prevGifs, ...response.data]);
      setOffset((prevOffset) => prevOffset + LIMIT);
      setHasMore(response.data.length === LIMIT);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load more GIFs');
      console.error('Error loading more GIFs:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGifClick = (gif: GifObject) => {
    setSelectedGif(gif);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedGif(null), 300); // Delay to allow animation
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-pink-50 dark:from-gray-950 dark:via-purple-950 dark:to-gray-950">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-white/70 dark:bg-gray-900/70 border-b border-gray-200 dark:border-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="text-center mb-6">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-2">
              SAGO
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              {query ? `Results for "${query}"` : 'Search A GIF Out'}
            </p>
          </div>
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />
        </div>
      </header>

      {/* Main Content */}
      <main className="py-12">
        {error ? (
          <EmptyState type="error" message={error} />
        ) : isLoading && gifs.length === 0 ? (
          <div className="flex justify-center items-center py-20">
            <LoadingSpinner size="lg" />
          </div>
        ) : gifs.length === 0 ? (
          <EmptyState type={query ? 'no-results' : 'initial'} query={query} />
        ) : (
          <>
            <GifGrid gifs={gifs} onGifClick={handleGifClick} />

            {/* Load More Button */}
            {hasMore && (
              <div className="flex justify-center mt-12">
                <button
                  onClick={handleLoadMore}
                  disabled={isLoading}
                  className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold rounded-full transition-all duration-200 transform hover:scale-105 disabled:scale-100 shadow-lg disabled:cursor-not-allowed flex items-center gap-3"
                >
                  {isLoading ? (
                    <>
                      <LoadingSpinner size="sm" />
                      <span>Loading...</span>
                    </>
                  ) : (
                    <>
                      <span>Load More</span>
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-600 dark:text-gray-400">
        <p>
          Powered by{' '}
          <a
            href="https://giphy.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-purple-600 dark:text-purple-400 hover:underline"
          >
            Giphy
          </a>
        </p>
      </footer>

      {/* GIF Modal */}
      <GifModal gif={selectedGif} isOpen={isModalOpen} onClose={handleCloseModal} />
    </div>
  );
}
