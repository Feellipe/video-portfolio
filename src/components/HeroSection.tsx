'use client';

import { motion } from 'framer-motion';
import { Play, Info } from 'lucide-react';

interface HeroSectionProps {
  onPlayClick?: () => void;
}

export function HeroSection({ onPlayClick }: HeroSectionProps) {
  // Imagem de fundo customizada para o hero
  const heroBackground = '/imgs/BG02.jpg';

  return (
    <section className="relative min-h-[85vh] sm:min-h-[90vh] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroBackground}
          alt="Featured Video"
          className="w-full h-full object-cover object-center"
        />
        {/* Dark Gradient Overlay - Left side darker for text */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        {/* Bottom Gradient for smooth transition */}
        <div className="absolute bottom-0 left-0 right-0 h-80 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/90 to-transparent" />
      </div>

      {/* Content - Left Aligned */}
      <div className="relative z-10 h-full min-h-[85vh] sm:min-h-[90vh] flex items-center">
        <div className="px-4 sm:px-8 md:px-12 lg:px-16 max-w-2xl">
          {/* Logo Badge */}
          <motion.div
            className="inline-flex items-center gap-2 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <span className="text-[#E91E8C] text-sm font-bold tracking-wider uppercase">
              Featured Work
            </span>
          </motion.div>

          {/* Main Title - Like Netflix Show Title */}
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Crafting Visual
            <br />
            <span className="gradient-text">Stories</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            className="text-gray-300 text-base sm:text-lg md:text-xl max-w-lg mb-6 line-clamp-3"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
           With High early retantion techniques, Dynamic cuts, and visual effects across all platforms.
          </motion.p>

          {/* CTA Buttons - Netflix Style */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <button
              onClick={onPlayClick}
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded bg-white text-black font-semibold hover:bg-white/80 transition-all"
            >
              <Play className="w-5 h-5 fill-black" />
              Play
            </button>
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded bg-gray-500/70 text-white font-semibold hover:bg-gray-500/50 transition-all"
            >
              <Info className="w-5 h-5" />
              More Info
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
