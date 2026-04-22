'use client';

import { useEffect, useState } from 'react';
import { X, ExternalLink, Maximize2, Minimize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Video } from '@/lib/video-data';

interface VideoPlayerModalProps {
  video: Video | null;
  isOpen: boolean;
  onClose: () => void;
}

export function VideoPlayerModal({ video, isOpen, onClose }: VideoPlayerModalProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => {
      window.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!video) return null;

  const isVertical = video.type === 'instagram' || video.type === 'youtube-short';

  const getTitle = () => {
    switch (video.type) {
      case 'instagram':
        return 'Instagram Reel';
      case 'youtube-short':
        return 'YouTube Short';
      case 'youtube-long':
        return 'YouTube Video';
      default:
        return 'Video';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/95 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            className={`relative z-10 ${
              isFullscreen 
                ? 'w-full h-full p-4' 
                : isVertical 
                  ? 'w-[95%] sm:w-auto sm:max-w-[360px]'
                  : 'w-[95%] sm:w-[90%] md:w-[80%] lg:w-[70%] max-w-5xl'
            }`}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-3 px-1">
              <div>
                <h2 className="text-lg sm:text-xl font-bold gradient-text">
                  {video.title}
                </h2>
                <p className="text-gray-400 text-xs sm:text-sm">{getTitle()}</p>
              </div>
              <div className="flex items-center gap-1 sm:gap-2">
                <button
                  onClick={() => setIsFullscreen(!isFullscreen)}
                  className="p-1.5 sm:p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                  title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                >
                  {isFullscreen ? (
                    <Minimize2 className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  ) : (
                    <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  )}
                </button>
                <a
                  href={video.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 sm:p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                  title="Open original"
                >
                  <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </a>
                <button
                  onClick={onClose}
                  className="p-1.5 sm:p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <X className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </button>
              </div>
            </div>

            {/* Video Container */}
            <div 
              className={`relative rounded-lg overflow-hidden ${
                isFullscreen 
                  ? 'h-[calc(100vh-100px)]' 
                  : isVertical 
                    ? 'aspect-[9/16] max-h-[80vh] mx-auto'
                    : 'aspect-video'
              }`}
              style={{
                boxShadow: video.type === 'youtube-long'
                  ? '0 0 50px rgba(233, 30, 140, 0.3), 0 0 100px rgba(0, 212, 255, 0.2)'
                  : '0 0 50px rgba(0, 212, 255, 0.3), 0 0 100px rgba(233, 30, 140, 0.2)',
              }}
            >
              {video.type === 'instagram' ? (
                <InstagramEmbed url={video.embedUrl} />
              ) : (
                <iframe
                  src={`${video.embedUrl}?autoplay=1&rel=0`}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Instagram Embed Component with actual embed
function InstagramEmbed({ url }: { url: string }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load Instagram embed script
    const loadInstagramScript = () => {
      if (typeof window !== 'undefined') {
        // Check if script already exists
        const existingScript = document.querySelector('script[src="//www.instagram.com/embed.js"]');
        
        if (!existingScript) {
          const script = document.createElement('script');
          script.src = '//www.instagram.com/embed.js';
          script.async = true;
          script.onload = () => {
            // @ts-expect-error - Instagram embed API
            if (window.instgrm) {
              // @ts-expect-error - Instagram embed API
              window.instgrm.Embeds.process();
            }
          };
          document.body.appendChild(script);
        } else {
          // Script already exists, just process embeds
          // @ts-expect-error - Instagram embed API
          if (window.instgrm) {
            // @ts-expect-error - Instagram embed API
            window.instgrm.Embeds.process();
          }
        }
        
        setIsLoading(false);
      }
    };

    loadInstagramScript();
    
    // Set a timeout to hide loading state
    const timeout = setTimeout(() => setIsLoading(false), 3000);
    
    return () => clearTimeout(timeout);
  }, [url]);

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#E91E8C] via-[#833AB4] to-[#F77737] flex items-center justify-center">
      <div className="w-full h-full flex flex-col items-center justify-center">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <div className="w-10 h-10 border-4 border-white/30 border-t-white rounded-full animate-spin" />
          </div>
        )}
        
        {/* Instagram Embed Iframe */}
        <iframe
          src={url}
          className="w-full h-full border-0"
          style={{ background: 'white' }}
          loading="lazy"
        />
      </div>
    </div>
  );
}
