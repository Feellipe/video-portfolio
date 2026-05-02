'use client';

import { Film, Instagram, Youtube, Mail, Heart } from 'lucide-react';

interface FooterProps {
  className?: string;
}

export function Footer({ className = '' }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`relative bg-black border-t border-white/10 ${className}`}>
      {/* Gradient Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E91E8C] to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <a href="/" className="inline-flex items-center gap-2 mb-4">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 bg-gradient-to-br from-[#E91E8C] to-[#00D4FF] rounded-lg" />
                <div className="absolute inset-[2px] bg-black rounded-lg flex items-center justify-center">
                  <Film className="w-5 h-5 text-white" />
                </div>
              </div>
              <span className="text-xl font-bold">
                <span className="text-white">Edit</span>
                <span className="gradient-text">Pro</span>
              </span>
            </a>
            <p className="text-gray-400 text-sm max-w-xs">
              Professional video editing services for brands and creators who want to stand out.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <div className="flex flex-col gap-2">
              <a href="#portfolio" className="text-gray-400 hover:text-white transition-colors text-sm">
                Portfolio
              </a>
              <a href="#instagram" className="text-gray-400 hover:text-white transition-colors text-sm">
                Instagram Reels
              </a>
              <a href="#shorts" className="text-gray-400 hover:text-white transition-colors text-sm">
                YouTube Shorts
              </a>
              <a href="#longform" className="text-gray-400 hover:text-white transition-colors text-sm">
                Long Form
              </a>
            </div>
          </div>

          {/* Social & Contact */}
          <div className="text-center md:text-right">
            <h3 className="text-white font-semibold mb-4">Connect</h3>
            <div className="flex items-center justify-center md:justify-end gap-4 mb-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#E91E8C]/20 hover:border-[#E91E8C] transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#00D4FF]/20 hover:border-[#00D4FF] transition-all"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5 text-white" />
              </a>
              <a
                href="#contact"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all"
                aria-label="Email"
              >
                <Mail className="w-5 h-5 text-white" />
              </a>
            </div>
            <a
              href="mailto:fel.cavalcanti.a@gmail.com"
              className="text-gray-400 hover:text-white transition-colors text-sm"
            >
              fel.cavalcanti.a@gmail.com
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {currentYear} Felipe-EditPro. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-[#E91E8C] fill-[#E91E8C]" /> for video creators
          </p>
        </div>
      </div>
    </footer>
  );
}
