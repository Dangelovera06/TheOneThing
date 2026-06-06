import React from 'react';
import { Button } from '@/components/ui/button';
import { Sparkles, Video, Zap } from 'lucide-react';
import { BeamsBackground } from '@/components/ui/beams-background';
import AnimatedUnderline from './AnimatedUnderline';

export default function HeroSection() {
  return (
    <BeamsBackground intensity="strong" className="min-h-screen">
      <section id="home" className="relative flex items-center">
        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-32">
          <div className="grid lg:grid-cols-1 gap-12 items-center text-center">
            {/* Text Content */}
            <div className="space-y-8">
              <div className="flex justify-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600/20 backdrop-blur-sm rounded-full border border-blue-500/30 shadow-lg">
                  <Sparkles className="w-4 h-4 text-blue-400" />
                  <span className="text-sm font-medium text-blue-300">
                    The Ultimate AI Script Playbook
                  </span>
                </div>
              </div>

              <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">
                <span className="text-white block mb-2">Stop Wasting Hours on</span>
                <span className="relative inline-block bg-gradient-to-r from-blue-400 via-purple-400 to-purple-500 bg-clip-text text-transparent">
                  Video Scripts That Don't Convert
                  <AnimatedUnderline className="absolute left-0 -bottom-6 w-full h-[60px] overflow-visible pointer-events-none" />
                </span>
              </h1>

              <p className="text-2xl text-gray-200 leading-relaxed max-w-3xl mx-auto font-medium">
                The only AI script-writing playbook you'll ever need to turn ideas into high-converting videos.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="https://whop.com/checkout/plan_RsH9sJTGxniN0?d2c=true" target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    className="text-lg px-8 py-7 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-xl shadow-blue-500/50 hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105"
                  >
                    GET THE PLAYBOOK NOW - $47
                  </Button>
                </a>
              </div>

              {/* Authority Badges */}
              <div className="flex flex-wrap gap-4 pt-6 justify-center">
                <div className="flex items-center gap-2 px-4 py-2 bg-gray-900/80 backdrop-blur-sm rounded-lg border border-blue-500/30 shadow-lg">
                  <Video className="w-5 h-5 text-blue-400" />
                  <span className="text-sm font-medium text-gray-200">Works with HeyGen, Synthesia & More</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-gray-900/80 backdrop-blur-sm rounded-lg border border-purple-500/30 shadow-lg">
                  <Zap className="w-5 h-5 text-purple-400" />
                  <span className="text-sm font-medium text-gray-200">500+ Entrepreneurs Trained</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </BeamsBackground>
  );
}
