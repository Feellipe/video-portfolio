'use client';

import { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { VideoCard } from './VideoCard';
import type { Video } from '@/lib/video-data';

interface VideoRowProps {
  title: string;
  videos: Video[];
  onVideoClick: (video: Video) => void;
}

export function VideoRow({ 
  title, 
  videos, 
  onVideoClick,
}: VideoRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    const ref = scrollRef.current;
    if (ref) {
      ref.addEventListener('scroll', checkScroll);
      return () => ref.removeEventListener('scroll', checkScroll);
    }
  }, [videos]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.8;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="relative mb-2 sm:mb-4">
      {/* Category Title - Small like Netflix */}
      <div className="px-4 sm:px-8 md:px-12 lg:px-16 mb-1 sm:mb-2">
        <h2 className="text-sm sm:text-base md:text-lg font-semibold text-white/90 hover:text-white transition-colors cursor-pointer inline-flex items-center gap-1">
          {title}
          <ChevronRight className="w-4 h-4 opacity-50" />
        </h2>
      </div>

      {/* Navigation Arrows */}
      {canScrollLeft && (
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 z-20 -translate-y-1/2 mt-3 p-1 sm:p-2 rounded-r bg-black/80 hover:bg-black/90 transition-all"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
        </button>
      )}

      {canScrollRight && (
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 z-20 -translate-y-1/2 mt-3 p-1 sm:p-2 rounded-l bg-black/80 hover:bg-black/90 transition-all"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
        </button>
      )}

      {/* Video Carousel - Tighter spacing */}
      <div
        ref={scrollRef}
        className="flex gap-1 sm:gap-2 overflow-x-auto hide-scrollbar px-4 sm:px-8 md:px-12 lg:px-16 py-1"
      >
        {videos.map((video, index) => (
          <motion.div
            key={video.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05, duration: 0.3 }}
          >
            <VideoCard video={video} onClick={() => onVideoClick(video)} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
