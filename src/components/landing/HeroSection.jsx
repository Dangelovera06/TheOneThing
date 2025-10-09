import React from 'react';
import { Button } from '@/components/ui/button';
import { Sparkles, Video, Zap } from 'lucide-react';
import { BeamsBackground } from '@/components/ui/beams-background';

export default function HeroSection() {
  return (
    <BeamsBackground intensity="strong" className="min-h-screen">
      <section id="home" className="relative flex items-center">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-32">
          <div className="grid lg:grid-cols-1 gap-8 sm:gap-12 items-center text-center">
            {/* Text Content */}
            <div className="space-y-6 sm:space-y-8">
              {/* Badge */}
              <div className="flex justify-center">
                <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-600/20 backdrop-blur-sm rounded-full border border-blue-500/30 shadow-lg">
                  <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-400" />
                  <span className="text-xs sm:text-sm font-medium text-blue-300">
                    The Ultimate AI Script Playbook
                  </span>
                </div>
              </div>

              {/* Main Headline - Optimized for Mobile */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight leading-tight px-2">
                <span className="text-white block mb-1 sm:mb-2">Stop Wasting Hours on</span>
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-purple-500 bg-clip-text text-transparent block">
                  Video Scripts That Don't Convert
                </span>
              </h1>

              {/* Subheadline - Optimized for Mobile */}
              <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-200 leading-relaxed max-w-3xl mx-auto font-medium px-2">
                The only AI script-writing playbook you'll ever need to turn ideas into high-converting videos.
              </p>

              {/* CTA Button - Optimized for Mobile */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
                <Button
                  size="lg"
                  className="text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-7 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-xl shadow-blue-500/50 hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105 w-full sm:w-auto"
                >
                  GET THE PLAYBOOK NOW - $47
                </Button>
              </div>

              {/* Authority Badges - Optimized for Mobile */}
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 pt-4 sm:pt-6 justify-center px-4">
                <div className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-gray-900/80 backdrop-blur-sm rounded-lg border border-blue-500/30 shadow-lg">
                  <Video className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 flex-shrink-0" />
                  <span className="text-xs sm:text-sm font-medium text-gray-200">Works with HeyGen, Synthesia & More</span>
                </div>
                <div className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-gray-900/80 backdrop-blur-sm rounded-lg border border-purple-500/30 shadow-lg">
                  <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400 flex-shrink-0" />
                  <span className="text-xs sm:text-sm font-medium text-gray-200">500+ Entrepreneurs Trained</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </BeamsBackground>
  );
}
