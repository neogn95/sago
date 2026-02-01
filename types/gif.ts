// Type definitions for Giphy API responses

export interface GifImages {
  original: {
    url: string;
    width: string;
    height: string;
    size: string;
  };
  fixed_height: {
    url: string;
    width: string;
    height: string;
  };
  fixed_width: {
    url: string;
    width: string;
    height: string;
  };
  preview_gif: {
    url: string;
    width: string;
    height: string;
  };
}

export interface GifObject {
  id: string;
  title: string;
  url: string;
  images: GifImages;
  rating: string;
  username?: string;
}

export interface GiphyResponse {
  data: GifObject[];
  pagination: {
    total_count: number;
    count: number;
    offset: number;
  };
  meta: {
    status: number;
    msg: string;
    response_id: string;
  };
}
