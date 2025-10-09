
import React from 'react';
import { Button } from '@/components/ui/button';
import { Sparkles, Video, Zap } from 'lucide-react';

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-black">
      {/* Animated Blue Ambient Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-600/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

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

            <h1 className="text-8xl md:text-9xl font-extrabold tracking-tighter bg-gradient-to-r from-blue-400 via-purple-400 to-purple-500 bg-clip-text text-transparent">
              The One Thing
            </h1>

            <p className="text-2xl md:text-3xl text-gray-200 leading-relaxed max-w-3xl mx-auto font-medium">
              The only AI script-writing playbook you'll ever need to turn ideas into high-converting videos.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="text-lg px-8 py-7 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-xl shadow-blue-500/50 hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105"
              >
                GET THE PLAYBOOK NOW - $47
              </Button>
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

          {/* Visual */}
          <div className="relative max-w-3xl mx-auto">
            <div className="relative bg-gray-900/50 backdrop-blur-xl rounded-3xl shadow-2xl shadow-blue-500/20 overflow-hidden border border-blue-500/20">
              {/* Split Screen Effect */}
              <div className="grid grid-cols-2">
                {/* Before - Struggling */}
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 flex flex-col items-center justify-center min-h-[400px] relative">
                  <div className="absolute top-4 left-4 px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full">
                    BEFORE
                  </div>
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 mx-auto bg-gray-700 rounded-lg animate-pulse" />
                    <div className="w-32 h-3 bg-gray-700 rounded animate-pulse" />
                    <div className="w-24 h-3 bg-gray-700 rounded animate-pulse" />
                    <div className="text-4xl">😰</div>
                    <p className="text-sm text-gray-400 font-medium">Blank Page<br />Writer's Block</p>
                  </div>
                </div>

                {/* After - Success */}
                <div className="bg-gradient-to-br from-blue-900/40 to-purple-900/40 p-8 flex flex-col items-center justify-center min-h-[400px] relative">
                  <div className="absolute top-4 right-4 px-3 py-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-bold rounded-full">
                    AFTER
                  </div>
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 mx-auto bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/50">
                      <Sparkles className="w-8 h-8 text-white" />
                    </div>
                    <div className="space-y-2">
                      <div className="w-32 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded shadow-lg shadow-blue-400/30" />
                      <div className="w-28 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded shadow-lg shadow-blue-400/30" />
                      <div className="w-24 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded shadow-lg shadow-blue-400/30" />
                    </div>
                    <div className="text-4xl">🚀</div>
                    <p className="text-sm font-medium text-blue-300">
                      Professional Scripts<br />In Minutes
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 rounded-full shadow-xl shadow-purple-500/50 border border-blue-400/30">
              <p className="text-sm font-bold text-white">
                ⚡ Proven Framework
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
