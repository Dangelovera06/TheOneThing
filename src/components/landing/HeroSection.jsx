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

            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
              <span className="text-white block mb-2">Stop Wasting Hours on</span>
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-purple-500 bg-clip-text text-transparent block">
                Video Scripts That Don't Convert
              </span>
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
            <div className="relative z-10 bg-gradient-to-br from-blue-900/50 to-purple-900/50 backdrop-blur-xl rounded-3xl p-8 border border-blue-500/30 shadow-2xl">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="space-y-3 font-mono text-sm">
                  <div className="text-blue-400">
                    <span className="text-purple-400">→</span> Generate persuasive scripts in minutes
                  </div>
                  <div className="text-blue-400">
                    <span className="text-purple-400">→</span> Hook viewers in the first 3 seconds
                  </div>
                  <div className="text-blue-400">
                    <span className="text-purple-400">→</span> Turn viewers into paying customers
                  </div>
                  <div className="text-green-400 animate-pulse">
                    <span className="text-white">✓</span> No more blank page syndrome
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
