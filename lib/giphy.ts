import { GiphyResponse } from '@/types/gif';

const GIPHY_API_KEY = process.env.NEXT_PUBLIC_GIPHY_API_KEY;
const GIPHY_BASE_URL = 'https://api.giphy.com/v1/gifs';

if (!GIPHY_API_KEY) {
    console.warn('Warning: NEXT_PUBLIC_GIPHY_API_KEY is not set. Please add it to your .env.local file.');
}

/**
 * Search for GIFs using the Giphy API
 * @param query - Search term
 * @param limit - Number of results to return (default: 25)
 * @param offset - Offset for pagination (default: 0)
 * @returns Promise with GiphyResponse
 */
export async function searchGifs(
    query: string,
    limit: number = 25,
    offset: number = 0
): Promise<GiphyResponse> {
    if (!GIPHY_API_KEY) {
        throw new Error('Giphy API key is not configured. Please add NEXT_PUBLIC_GIPHY_API_KEY to your .env.local file.');
    }

    const params = new URLSearchParams({
        api_key: GIPHY_API_KEY,
        q: query,
        limit: limit.toString(),
        offset: offset.toString(),
        rating: 'g', // Family-friendly content
        lang: 'en',
    });

    const response = await fetch(`${GIPHY_BASE_URL}/search?${params}`);

    if (!response.ok) {
        throw new Error(`Giphy API error: ${response.status} ${response.statusText}`);
    }

    const data: GiphyResponse = await response.json();
    return data;
}

/**
 * Get trending GIFs from Giphy
 * @param limit - Number of results to return (default: 25)
 * @param offset - Offset for pagination (default: 0)
 * @returns Promise with GiphyResponse
 */
export async function getTrendingGifs(
    limit: number = 25,
    offset: number = 0
): Promise<GiphyResponse> {
    if (!GIPHY_API_KEY) {
        throw new Error('Giphy API key is not configured. Please add NEXT_PUBLIC_GIPHY_API_KEY to your .env.local file.');
    }

    const params = new URLSearchParams({
        api_key: GIPHY_API_KEY,
        limit: limit.toString(),
        offset: offset.toString(),
        rating: 'g',
    });

    const response = await fetch(`${GIPHY_BASE_URL}/trending?${params}`);

    if (!response.ok) {
        throw new Error(`Giphy API error: ${response.status} ${response.statusText}`);
    }

    const data: GiphyResponse = await response.json();
    return data;
}
