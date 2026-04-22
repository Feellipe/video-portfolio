'use client';

import { useState } from 'react';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { VideoRow } from '@/components/VideoRow';
import { VideoPlayerModal } from '@/components/VideoPlayerModal';
import { SkillsSection } from '@/components/SkillsSection';
import { Footer } from '@/components/Footer';
import { allVideos, type Video } from '@/lib/video-data';

export default function Home() {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleVideoClick = (video: Video) => {
    setSelectedVideo(video);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedVideo(null), 300);
  };

  return (
    <main className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <Header />

      {/* Hero Section - Netflix Style */}
      <HeroSection />

      {/* Portfolio Section - Netflix Categories Style */}
      <section id="portfolio" className="relative z-10 -mt-20 pb-8">
        {/* Instagram Reels Row */}
        <div id="instagram" className="mt-5">
          <VideoRow
            title="Instagram Reels"
            videos={allVideos.instagramReels}
            onVideoClick={handleVideoClick}
          />
        </div>

        {/* YouTube Shorts Row */}
        <div id="shorts">
          <VideoRow
            title="YouTube Shorts"
            videos={allVideos.youtubeShorts}
            onVideoClick={handleVideoClick}
          />
        </div>

        {/* YouTube Long Form Row */}
        <div id="longform">
          <VideoRow
            title="Long Form Content"
            videos={allVideos.youtubeLongForm}
            onVideoClick={handleVideoClick}
          />
        </div>
      </section>

      {/* Skills Section */}
      <SkillsSection />

      {/* Contact Section */}
      <section id="contact" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 mt-auto">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
            <span className="text-white">Ready to </span>
            <span className="gradient-text">Collaborate?</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg mb-6 max-w-xl mx-auto">
            Let&apos;s bring your vision to life with professional video editing.
          </p>
          <a
            href="mailto:contact@editpro.com"
            className="inline-flex items-center gap-2 px-6 py-3 rounded bg-gradient-to-r from-[#E91E8C] to-[#00D4FF] text-white font-semibold hover:opacity-90 transition-all"
          >
            Get in Touch
          </a>
        </div>
      </section>

      {/* Footer */}
      <Footer className="mt-auto" />

      {/* Video Player Modal */}
      <VideoPlayerModal
        video={selectedVideo}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </main>
  );
}
