export interface Video {
  id: string;
  title: string;
  type: 'instagram' | 'youtube-short' | 'youtube-long';
  thumbnail?: string;
  embedUrl: string;
  originalUrl: string;
  description?: string;
}

// Instagram Reels
export const instagramReels: Video[] = [
  {
    id: 'ig-1',
    title: 'Instagram Reel 1',
    type: 'instagram',
    embedUrl: 'https://www.instagram.com/p/DV8wV15Dd8e/embed/captioned',
    originalUrl: 'https://www.instagram.com/p/DV8wV15Dd8e/',
    description: 'Video editing showcase',
  },
  {
    id: 'ig-2',
    title: 'Instagram Reel 2',
    type: 'instagram',
    embedUrl: 'https://www.instagram.com/p/DVjvxfLEQ6M/embed/captioned',
    originalUrl: 'https://www.instagram.com/p/DVjvxfLEQ6M/',
    description: 'Video editing showcase',
  },
  {
    id: 'ig-3',
    title: 'Instagram Reel 3',
    type: 'instagram',
    embedUrl: 'https://www.instagram.com/p/DVhaNS0jRbP/embed/captioned',
    originalUrl: 'https://www.instagram.com/p/DVhaNS0jRbP/',
    description: 'Video editing showcase',
  },
];

// YouTube Shorts
export const youtubeShorts: Video[] = [
  {
    id: 'yt-short-1',
    title: 'YouTube Short 1',
    type: 'youtube-short',
    embedUrl: 'https://www.youtube.com/embed/eLqxwArmEMY',
    originalUrl: 'https://www.youtube.com/shorts/eLqxwArmEMY',
    thumbnail: `https://img.youtube.com/vi/eLqxwArmEMY/maxresdefault.jpg`,
    description: 'YouTube Short',
  },
  {
    id: 'yt-short-2',
    title: 'YouTube Short 2',
    type: 'youtube-short',
    embedUrl: 'https://www.youtube.com/embed/H1bYSD39bGg',
    originalUrl: 'https://www.youtube.com/shorts/H1bYSD39bGg',
    thumbnail: `https://img.youtube.com/vi/H1bYSD39bGg/maxresdefault.jpg`,
    description: 'YouTube Short',
  },
  {
    id: 'yt-short-3',
    title: 'YouTube Short 3',
    type: 'youtube-short',
    embedUrl: 'https://www.youtube.com/embed/4EIuwDbp1V4',
    originalUrl: 'https://www.youtube.com/shorts/4EIuwDbp1V4',
    thumbnail: `https://img.youtube.com/vi/4EIuwDbp1V4/maxresdefault.jpg`,
    description: 'YouTube Short',
  },
  {
    id: 'yt-short-4',
    title: 'YouTube Short 4',
    type: 'youtube-short',
    embedUrl: 'https://www.youtube.com/embed/wCcXLcGb_HU',
    originalUrl: 'https://www.youtube.com/shorts/wCcXLcGb_HU',
    thumbnail: `https://img.youtube.com/vi/wCcXLcGb_HU/maxresdefault.jpg`,
    description: 'YouTube Short',
  },
  {
    id: 'yt-short-5',
    title: 'YouTube Short 5',
    type: 'youtube-short',
    embedUrl: 'https://www.youtube.com/embed/g-5s-U53FLQ',
    originalUrl: 'https://www.youtube.com/shorts/g-5s-U53FLQ',
    thumbnail: `https://img.youtube.com/vi/g-5s-U53FLQ/maxresdefault.jpg`,
    description: 'YouTube Short',
  },
  {
    id: 'yt-short-6',
    title: 'YouTube Short 6',
    type: 'youtube-short',
    embedUrl: 'https://www.youtube.com/embed/VJBy0h2o9WI',
    originalUrl: 'https://www.youtube.com/shorts/VJBy0h2o9WI',
    thumbnail: `https://img.youtube.com/vi/VJBy0h2o9WI/maxresdefault.jpg`,
    description: 'YouTube Short',
  },
  {
    id: 'yt-short-7',
    title: 'YouTube Short 7',
    type: 'youtube-short',
    embedUrl: 'https://www.youtube.com/embed/_zHYVPPFkA4',
    originalUrl: 'https://www.youtube.com/shorts/_zHYVPPFkA4',
    thumbnail: `https://img.youtube.com/vi/_zHYVPPFkA4/maxresdefault.jpg`,
    description: 'YouTube Short',
  },
  {
    id: 'yt-short-8',
    title: 'YouTube Short 8',
    type: 'youtube-short',
    embedUrl: 'https://www.youtube.com/embed/lKJ9uKeluAQ',
    originalUrl: 'https://www.youtube.com/shorts/lKJ9uKeluAQ',
    thumbnail: `https://img.youtube.com/vi/lKJ9uKeluAQ/maxresdefault.jpg`,
    description: 'YouTube Short',
  },
  {
    id: 'yt-short-9',
    title: 'YouTube Short 9',
    type: 'youtube-short',
    embedUrl: 'https://www.youtube.com/embed/292r5h4ZRYw',
    originalUrl: 'https://www.youtube.com/shorts/292r5h4ZRYw',
    thumbnail: `https://img.youtube.com/vi/292r5h4ZRYw/maxresdefault.jpg`,
    description: 'YouTube Short',
  },
];

// YouTube Long Form
export const youtubeLongForm: Video[] = [
  {
    id: 'yt-long-1',
    title: 'YouTube Video 1',
    type: 'youtube-long',
    embedUrl: 'https://www.youtube.com/embed/eqqWMBU5y6c',
    originalUrl: 'https://www.youtube.com/watch?v=eqqWMBU5y6c',
    thumbnail: `https://img.youtube.com/vi/eqqWMBU5y6c/maxresdefault.jpg`,
    description: 'Long form video content',
  },
  {
    id: 'yt-long-2',
    title: 'YouTube Video 2',
    type: 'youtube-long',
    embedUrl: 'https://www.youtube.com/embed/Mm9zviOp38U',
    originalUrl: 'https://www.youtube.com/watch?v=Mm9zviOp38U',
    thumbnail: `https://img.youtube.com/vi/Mm9zviOp38U/maxresdefault.jpg`,
    description: 'Long form video content',
  },
  {
    id: 'yt-long-3',
    title: 'YouTube Video 3',
    type: 'youtube-long',
    embedUrl: 'https://www.youtube.com/embed/pNk-qTQesfs',
    originalUrl: 'https://www.youtube.com/watch?v=pNk-qTQesfs',
    thumbnail: `https://img.youtube.com/vi/pNk-qTQesfs/maxresdefault.jpg`,
    description: 'Long form video content',
  },
];

export const allVideos = {
  instagramReels,
  youtubeShorts,
  youtubeLongForm,
};
