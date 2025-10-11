
import React from 'react';
import Navigation from '../components/landing/Navigation';
import HeroSection from '../components/landing/HeroSection';
import VideoSection from '../components/landing/VideoSection';
import ProblemSection from '../components/landing/ProblemSection';
import SolutionSection from '../components/landing/SolutionSection';
import TargetAudienceSection from '../components/landing/TargetAudienceSection';
import FAQSection from '../components/landing/FAQSection';
import CTASection from '../components/landing/CTASection';

export default function Landing() {
  return (
    <div className="min-h-screen bg-black">
      <Navigation />
      <HeroSection />
      <VideoSection />
      <ProblemSection />
      <SolutionSection />
      <TargetAudienceSection />
      <FAQSection />
      <CTASection />
      
      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
                The One Thing
              </h3>
              <p className="text-gray-400">
                Professional video scripts in minutes with our proven framework.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <div className="space-y-2">
                <a href="#home" className="block hover:text-purple-400 transition-colors">Home</a>
                <a href="#what-you-get" className="block hover://text-purple-400 transition-colors">What You Get</a>
                <a href="#for-who" className="block hover:text-purple-400 transition-colors">Who It's For</a>
                <a href="#faq" className="block hover:text-purple-400 transition-colors">FAQ</a>
              </div>
            </div>
            
            <div id="contact">
              <h4 className="font-semibold text-white mb-4">Contact</h4>
              <p className="text-gray-400 mb-2">support@the1thing.com</p>
              <p className="text-gray-400">Available 24/7</p>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-gray-500">
            <p>&copy; 2024 The One Thing. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
