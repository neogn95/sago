import { GifObject, GiphyResponse } from '@/types/gif'

export const mockGifObject: GifObject = {
    id: 'test-gif-123',
    title: 'Test GIF Title',
    url: 'https://giphy.com/gifs/test-gif-123',
    rating: 'g',
    username: 'testuser',
    images: {
        original: {
            url: 'https://media.giphy.com/media/test-gif-123/giphy.gif',
            width: '480',
            height: '270',
            size: '1234567',
        },
        fixed_height: {
            url: 'https://media.giphy.com/media/test-gif-123/200.gif',
            width: '356',
            height: '200',
        },
        fixed_width: {
            url: 'https://media.giphy.com/media/test-gif-123/200w.gif',
            width: '200',
            height: '113',
        },
        preview_gif: {
            url: 'https://media.giphy.com/media/test-gif-123/preview.gif',
            width: '150',
            height: '84',
        },
    },
}

export const mockGifObject2: GifObject = {
    id: 'test-gif-456',
    title: 'Another Test GIF',
    url: 'https://giphy.com/gifs/test-gif-456',
    rating: 'g',
    images: {
        original: {
            url: 'https://media.giphy.com/media/test-gif-456/giphy.gif',
            width: '480',
            height: '270',
            size: '987654',
        },
        fixed_height: {
            url: 'https://media.giphy.com/media/test-gif-456/200.gif',
            width: '356',
            height: '200',
        },
        fixed_width: {
            url: 'https://media.giphy.com/media/test-gif-456/200w.gif',
            width: '200',
            height: '113',
        },
        preview_gif: {
            url: 'https://media.giphy.com/media/test-gif-456/preview.gif',
            width: '150',
            height: '84',
        },
    },
}

export const mockGiphyResponse: GiphyResponse = {
    data: [mockGifObject, mockGifObject2],
    pagination: {
        total_count: 100,
        count: 2,
        offset: 0,
    },
    meta: {
        status: 200,
        msg: 'OK',
        response_id: 'test-response-id',
    },
}

export const mockEmptyGiphyResponse: GiphyResponse = {
    data: [],
    pagination: {
        total_count: 0,
        count: 0,
        offset: 0,
    },
    meta: {
        status: 200,
        msg: 'OK',
        response_id: 'test-response-id-empty',
    },
}
