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
    embedUrl: 'https://www.instagram.com/p/DW7XwKngNGN/embed/captioned',
    originalUrl: 'https://www.instagram.com/p/DW7XwKngNGN/',
    thumbnail: '/imgs/photo_2026-05-01_19-44-14-x001.jpg',
    description: 'Video editing showcase',
  },
  {
    id: 'ig-2',
    title: 'Instagram Reel 2',
    type: 'instagram',
    embedUrl: 'https://www.instagram.com/p/DWry97njtvA/embed/captioned',
    originalUrl: 'https://www.instagram.com/p/DWry97njtvA/',
    thumbnail: '/imgs/photo_2026-05-01_19-44-14--x002.jpg',
    description: 'Video editing showcase',
  },
  {
    id: 'ig-3',
    title: 'Instagram Reel 3',
    type: 'instagram',
    embedUrl: 'https://www.instagram.com/p/DV8wV15Dd8e/embed/captioned',
    originalUrl: 'https://www.instagram.com/p/DV8wV15Dd8e/',
    thumbnail: '/imgs/photo_2026-05-01_19-44-14--x003.jpg',
    description: 'Video editing showcase',
  },
  {
    id: 'ig-4',
    title: 'Instagram Reel 4',
    type: 'instagram',
    embedUrl: 'https://www.instagram.com/p/DWpXyDQDtzk/embed/captioned',
    originalUrl: 'https://www.instagram.com/p/DWpXyDQDtzk/',
    thumbnail: '/imgs/photo_2026-05-01_19-44-14--x004.jpg',
    description: 'Video editing showcase',
  },
  {
    id: 'ig-5',
    title: 'Instagram Reel 5',
    type: 'instagram',
    embedUrl: 'https://www.instagram.com/p/DRakkeHjkie/embed/captioned',
    originalUrl: 'https://www.instagram.com/p/DRakkeHjkie/',
    thumbnail: '/imgs/photo_2026-05-01_19-44-14--x005.jpg',
    description: 'Video editing showcase',
  },
  {
    id: 'ig-6',
    title: 'Instagram Reel 6',
    type: 'instagram',
    embedUrl: 'https://www.instagram.com/p/DSQpBspDjhR/embed/captioned',
    originalUrl: 'https://www.instagram.com/p/DSQpBspDjhR/',
    thumbnail: '/imgs/photo_2026-05-01_19-44-14--x006.jpg',
    description: 'Video editing showcase',
  },
  {
    id: 'ig-7',
    title: 'Instagram Reel 7',
    type: 'instagram',
    embedUrl: 'https://www.instagram.com/p/DVerA52EW7E/embed/captioned',
    originalUrl: 'https://www.instagram.com/p/DVerA52EW7E/',
    thumbnail: '/imgs/photo_2026-05-01_19-44-14--x007.jpg',
    description: 'Video editing showcase',
  }
];

// YouTube Shorts
export const youtubeShorts: Video[] = [
  {
    id: 'yt-short-1',
    title: 'YouTube Short 1',
    type: 'youtube-short',
    embedUrl: 'https://www.youtube.com/embed/B2J5Rb_OhJ8',
    originalUrl: 'https://youtube.com/shorts/B2J5Rb_OhJ8',
    thumbnail: `https://img.youtube.com/vi/B2J5Rb_OhJ8/maxresdefault.jpg`,
    description: 'YouTube Short',
  },
  {
    id: 'yt-short-2',
    title: 'YouTube Short 2',
    type: 'youtube-short',
    embedUrl: 'https://www.youtube.com/embed/jzNWfCHS0tc',
    originalUrl: 'https://youtube.com/shorts/jzNWfCHS0tc',
    thumbnail: `https://img.youtube.com/vi/jzNWfCHS0tc/maxresdefault.jpg`,
    description: 'YouTube Short',
  },
  {
    id: 'yt-short-3',
    title: 'YouTube Short 3',
    type: 'youtube-short',
    embedUrl: 'https://www.youtube.com/embed/SodpKpVF7Mw',
    originalUrl: 'https://youtube.com/shorts/SodpKpVF7Mw',
    thumbnail: `https://img.youtube.com/vi/SodpKpVF7Mw/maxresdefault.jpg`,
    description: 'YouTube Short',
  },
  {
    id: 'yt-short-4',
    title: 'YouTube Short 4',
    type: 'youtube-short',
    embedUrl: 'https://www.youtube.com/embed/dhX4SaIALt0',
    originalUrl: 'https://youtube.com/shorts/dhX4SaIALt0',
    thumbnail: `https://img.youtube.com/vi/dhX4SaIALt0/maxresdefault.jpg`,
    description: 'YouTube Short',
  },
  {
    id: 'yt-short-5',
    title: 'YouTube Short 5',
    type: 'youtube-short',
    embedUrl: 'https://www.youtube.com/embed/GReANcvKwL0',
    originalUrl: 'https://youtube.com/shorts/GReANcvKwL0',
    thumbnail: `https://img.youtube.com/vi/GReANcvKwL0/maxresdefault.jpg`,
    description: 'YouTube Short',
  },
  {
    id: 'yt-short-6',
    title: 'YouTube Short 6',
    type: 'youtube-short',
    embedUrl: 'https://www.youtube.com/embed/SBiAQjV5hN8',
    originalUrl: 'https://youtube.com/shorts/SBiAQjV5hN8',
    thumbnail: `https://img.youtube.com/vi/SBiAQjV5hN8/maxresdefault.jpg`,
    description: 'YouTube Short',
  },
  {
    id: 'yt-short-7',
    title: 'YouTube Short 7',
    type: 'youtube-short',
    embedUrl: 'https://www.youtube.com/embed/hf5R_L5eySU',
    originalUrl: 'https://youtube.com/shorts/hf5R_L5eySU',
    thumbnail: `https://img.youtube.com/vi/hf5R_L5eySU/maxresdefault.jpg`,
    description: 'YouTube Short',
  },
  {
    id: 'yt-short-8',
    title: 'YouTube Short 8',
    type: 'youtube-short',
    embedUrl: 'https://www.youtube.com/embed/jaMuMRJQtQ8',
    originalUrl: 'https://youtube.com/shorts/jaMuMRJQtQ8',
    thumbnail: `https://img.youtube.com/vi/jaMuMRJQtQ8/maxresdefault.jpg`,
    description: 'YouTube Short',
  },
  {
    id: 'yt-short-9',
    title: 'YouTube Short 9',
    type: 'youtube-short',
    embedUrl: 'https://www.youtube.com/embed/EUDzXONHiDI',
    originalUrl: 'https://youtube.com/shorts/EUDzXONHiDI',
    thumbnail: `https://img.youtube.com/vi/EUDzXONHiDI/maxresdefault.jpg`,
    description: 'YouTube Short',
  },
  {
    id: 'yt-short-10',
    title: 'YouTube Short 10',
    type: 'youtube-short',
    embedUrl: 'https://www.youtube.com/embed/B70vv3MNm4U',
    originalUrl: 'https://youtube.com/shorts/B70vv3MNm4U',
    thumbnail: `https://img.youtube.com/vi/B70vv3MNm4U/maxresdefault.jpg`,
    description: 'YouTube Short',
  },
  {
    id: 'yt-short-11',
    title: 'YouTube Short 11',
    type: 'youtube-short',
    embedUrl: 'https://www.youtube.com/embed/zpiqditnLXQ',
    originalUrl: 'https://youtube.com/shorts/zpiqditnLXQ',
    thumbnail: `https://img.youtube.com/vi/zpiqditnLXQ/maxresdefault.jpg`,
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
