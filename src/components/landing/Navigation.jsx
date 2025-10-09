import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/90 backdrop-blur-lg shadow-lg shadow-blue-500/10 border-b border-gray-800'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            The One Thing
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-gray-300 hover:text-purple-400 transition-colors font-medium"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('what-you-get')}
              className="text-gray-300 hover:text-purple-400 transition-colors font-medium"
            >
              What You Get
            </button>
            <button
              onClick={() => scrollToSection('proof')}
              className="text-gray-300 hover:text-purple-400 transition-colors font-medium"
            >
              Proof
            </button>
            <button
              onClick={() => scrollToSection('for-who')}
              className="text-gray-300 hover:text-purple-400 transition-colors font-medium"
            >
              Who It's For
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-gray-300 hover:text-purple-400 transition-colors font-medium"
            >
              FAQ
            </button>
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/50">
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-gray-300"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4">
            <button
              onClick={() => scrollToSection('home')}
              className="block w-full text-left text-gray-300 hover:text-purple-400 transition-colors font-medium py-2"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('what-you-get')}
              className="block w-full text-left text-gray-300 hover:text-purple-400 transition-colors font-medium py-2"
            >
              What You Get
            </button>
            <button
              onClick={() => scrollToSection('proof')}
              className="block w-full text-left text-gray-300 hover:text-purple-400 transition-colors font-medium py-2"
            >
              Proof
            </button>
            <button
              onClick={() => scrollToSection('for-who')}
              className="block w-full text-left text-gray-300 hover:text-purple-400 transition-colors font-medium py-2"
            >
              Who It's For
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="block w-full text-left text-gray-300 hover:text-purple-400 transition-colors font-medium py-2"
            >
              FAQ
            </button>
            <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/50">
              Get Started
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}