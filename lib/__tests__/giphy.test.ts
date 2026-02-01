import { searchGifs, getTrendingGifs } from '../giphy'
import { mockGiphyResponse, mockEmptyGiphyResponse } from '@/__tests__/mocks/gif-data'

describe('Giphy API', () => {
    beforeEach(() => {
        // Clear all mocks before each test
        jest.clearAllMocks()
    })

    describe('searchGifs', () => {
        it('should fetch search results successfully', async () => {
            const mockFetch = global.fetch as jest.Mock
            mockFetch.mockResolvedValueOnce({
                ok: true,
                json: async () => mockGiphyResponse,
            })

            const result = await searchGifs('cats', 25, 0)

            expect(mockFetch).toHaveBeenCalledTimes(1)
            expect(mockFetch).toHaveBeenCalledWith(
                expect.stringContaining('api.giphy.com/v1/gifs/search')
            )
            expect(mockFetch).toHaveBeenCalledWith(
                expect.stringContaining('q=cats')
            )
            expect(result).toEqual(mockGiphyResponse)
        })

        it('should include API key in request', async () => {
            const mockFetch = global.fetch as jest.Mock
            mockFetch.mockResolvedValueOnce({
                ok: true,
                json: async () => mockGiphyResponse,
            })

            await searchGifs('dogs', 10, 0)

            expect(mockFetch).toHaveBeenCalledWith(
                expect.stringContaining('api_key=test-api-key-12345')
            )
        })

        it('should handle pagination parameters', async () => {
            const mockFetch = global.fetch as jest.Mock
            mockFetch.mockResolvedValueOnce({
                ok: true,
                json: async () => mockGiphyResponse,
            })

            await searchGifs('funny', 50, 25)

            const callUrl = mockFetch.mock.calls[0][0]
            expect(callUrl).toContain('limit=50')
            expect(callUrl).toContain('offset=25')
        })

        it('should include rating and language parameters', async () => {
            const mockFetch = global.fetch as jest.Mock
            mockFetch.mockResolvedValueOnce({
                ok: true,
                json: async () => mockGiphyResponse,
            })

            await searchGifs('test')

            const callUrl = mockFetch.mock.calls[0][0]
            expect(callUrl).toContain('rating=g')
            expect(callUrl).toContain('lang=en')
        })

        it('should throw error when API key is missing', async () => {
            const originalKey = process.env.NEXT_PUBLIC_GIPHY_API_KEY
            delete process.env.NEXT_PUBLIC_GIPHY_API_KEY

            // Reset modules to reload giphy.ts with the new env var
            jest.resetModules()
            const { searchGifs: searchGifsReloaded } = await import('../giphy')

            await expect(searchGifsReloaded('test')).rejects.toThrow(
                'Giphy API key is not configured'
            )

            process.env.NEXT_PUBLIC_GIPHY_API_KEY = originalKey
            jest.resetModules()
        })

        it('should handle API errors', async () => {
            const mockFetch = global.fetch as jest.Mock
            mockFetch.mockResolvedValueOnce({
                ok: false,
                status: 404,
                statusText: 'Not Found',
            })

            await expect(searchGifs('test')).rejects.toThrow('Giphy API error')
        })

        it('should handle network errors', async () => {
            const mockFetch = global.fetch as jest.Mock
            mockFetch.mockRejectedValueOnce(new Error('Network error'))

            await expect(searchGifs('test')).rejects.toThrow('Network error')
        })

        it('should return empty results', async () => {
            const mockFetch = global.fetch as jest.Mock
            mockFetch.mockResolvedValueOnce({
                ok: true,
                json: async () => mockEmptyGiphyResponse,
            })

            const result = await searchGifs('asdfghjklqwerty')

            expect(result.data).toHaveLength(0)
            expect(result.pagination.total_count).toBe(0)
        })
    })

    describe('getTrendingGifs', () => {
        it('should fetch trending GIFs successfully', async () => {
            const mockFetch = global.fetch as jest.Mock
            mockFetch.mockResolvedValueOnce({
                ok: true,
                json: async () => mockGiphyResponse,
            })

            const result = await getTrendingGifs(25, 0)

            expect(mockFetch).toHaveBeenCalledTimes(1)
            expect(mockFetch).toHaveBeenCalledWith(
                expect.stringContaining('api.giphy.com/v1/gifs/trending')
            )
            expect(result).toEqual(mockGiphyResponse)
        })

        it('should include API key in request', async () => {
            const mockFetch = global.fetch as jest.Mock
            mockFetch.mockResolvedValueOnce({
                ok: true,
                json: async () => mockGiphyResponse,
            })

            await getTrendingGifs()

            expect(mockFetch).toHaveBeenCalledWith(
                expect.stringContaining('api_key=test-api-key-12345')
            )
        })

        it('should handle pagination parameters', async () => {
            const mockFetch = global.fetch as jest.Mock
            mockFetch.mockResolvedValueOnce({
                ok: true,
                json: async () => mockGiphyResponse,
            })

            await getTrendingGifs(30, 15)

            const callUrl = mockFetch.mock.calls[0][0]
            expect(callUrl).toContain('limit=30')
            expect(callUrl).toContain('offset=15')
        })

        it('should use default parameters', async () => {
            const mockFetch = global.fetch as jest.Mock
            mockFetch.mockResolvedValueOnce({
                ok: true,
                json: async () => mockGiphyResponse,
            })

            await getTrendingGifs()

            const callUrl = mockFetch.mock.calls[0][0]
            expect(callUrl).toContain('limit=25')
            expect(callUrl).toContain('offset=0')
        })

        it('should throw error when API key is missing', async () => {
            const originalKey = process.env.NEXT_PUBLIC_GIPHY_API_KEY
            delete process.env.NEXT_PUBLIC_GIPHY_API_KEY

            // Reset modules to reload giphy.ts with the new env var
            jest.resetModules()
            const { getTrendingGifs: getTrendingGifsReloaded } = await import('../giphy')

            await expect(getTrendingGifsReloaded()).rejects.toThrow(
                'Giphy API key is not configured'
            )

            process.env.NEXT_PUBLIC_GIPHY_API_KEY = originalKey
            jest.resetModules()
        })

        it('should handle API errors', async () => {
            const mockFetch = global.fetch as jest.Mock
            mockFetch.mockResolvedValueOnce({
                ok: false,
                status: 500,
                statusText: 'Internal Server Error',
            })

            await expect(getTrendingGifs()).rejects.toThrow('Giphy API error')
        })
    })
})
