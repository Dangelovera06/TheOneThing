
import React from 'react';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Lock } from 'lucide-react';

export default function CTASection() {
  const guarantees = [
    "Instant digital delivery",
    "Works with all major AI video tools",
    "The 'One Thing' framework used by 500+ entrepreneurs",
    "Start creating videos today"
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-black via-purple-900 to-black text-white relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-6">
          Ready to Stop Wasting Time on Scripts?
        </h2>
        
        <p className="text-xl md:text-2xl text-blue-100 mb-12 leading-relaxed">
          Get the complete <strong>'One Thing'</strong> Playbook and start creating professional, converting video content in the next 30 minutes.
        </p>

        {/* Price Box */}
        <div className="bg-white/10 backdrop-blur-md border-2 border-white/20 rounded-3xl p-8 mb-8 max-w-lg mx-auto">
          <div className="text-gray-300 text-lg mb-2">One-Time Investment</div>
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="text-5xl md:text-6xl font-bold">$47</span>
            <div className="text-left">
              <div className="text-sm text-gray-300">No monthly fees</div>
              <div className="text-sm text-gray-300">Lifetime access</div>
            </div>
          </div>
          
          <div className="space-y-3 text-left">
            {guarantees.map((guarantee, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                <span className="text-blue-100">{guarantee}</span>
              </div>
            ))}
          </div>
        </div>

        <a href="https://whop.com/the-one-thing-573c/the-one-thing-blueprint/" target="_blank" rel="noopener noreferrer">
          <Button
            size="lg"
            className="text-xl px-12 py-8 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105 mb-6"
          >
            GET INSTANT ACCESS NOW
          </Button>
        </a>

        <div className="flex items-center justify-center gap-2 text-sm text-gray-300">
          <Lock className="w-4 h-4" />
          <span>Secure checkout • Instant delivery</span>
        </div>

        {/* Risk Reversal */}
        <div className="mt-12 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 max-w-2xl mx-auto">
          <p className="text-lg text-blue-100">
            <span className="font-bold text-white">30-Day Money-Back Guarantee:</span> If you don't create at least one high-quality video script in the first 30 days, we'll refund every penny. No questions asked.
          </p>
        </div>
      </div>
    </section>
  );
}
