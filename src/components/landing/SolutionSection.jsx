import React from 'react';
import { CheckCircle2, Sparkles, Zap, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BeamsBackground } from '@/components/ui/beams-background';

export default function SolutionSection() {
  const benefits = [
    "Proven Hook-Heart-Help-Hope framework built-in",
    "Exact prompts that produce usable drafts in minutes",
    "Pre-formatted for HeyGen, Synthesia, Pictory & more",
    "Library of proven script templates ready to use",
    "Step-by-step instructions for every video type",
    "Scripts that sound natural and drive real results"
  ];

  return (
    <BeamsBackground intensity="strong" className="py-24">
      <section id="what-you-get" className="relative">
        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <div className="mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6 border border-white/20">
              <Sparkles className="w-5 h-5 text-white" />
              <span className="text-sm font-semibold text-white">THE SOLUTION</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              The "One Thing" System That Actually Works
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Here's what makes this different from everything else out there.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Left - Key Differentiator */}
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-4 text-white">What Makes This Different</h3>
                <div className="space-y-4 text-lg text-blue-50">
                  <p>
                    Most people try to write scripts from scratch. Or they use basic AI prompts that give them generic fluff.
                  </p>
                  <p className="font-semibold text-white">
                    <strong>The One Thing</strong> playbook gives you the exact prompts and frameworks that produce usable drafts in minutes.
                  </p>
                  <p>
                    No more staring at a blank page. No more robotic AI scripts that need hours of editing.
                  </p>
                </div>
              </div>
            </div>

            {/* Right - What You Get */}
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all duration-300"
                >
                  <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-lg text-white font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-12">
            <div className="max-w-3xl mx-auto">
              <h3 className="text-3xl font-bold mb-4 text-white">
                Ready to Transform Your Video Scripts?
              </h3>
              <p className="text-xl text-blue-100 mb-8">
                Get instant access to the complete playbook and start creating converting videos today.
              </p>
              <a href="https://whop.com/the-one-thing-573c/the-one-thing-blueprint/" target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  className="text-lg px-8 py-7 bg-white text-purple-600 hover:bg-blue-50 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                >
                  GET THE PLAYBOOK NOW - $47
                </Button>
              </a>
              <p className="mt-6 text-sm text-blue-200">
                <CheckCircle2 className="w-4 h-4 inline mr-2" />
                Instant Digital Download • Money-Back Guarantee
              </p>
            </div>
          </div>
        </div>
      </section>
    </BeamsBackground>
  );
}
