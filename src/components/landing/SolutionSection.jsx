
import React from 'react';
import { CheckCircle2, Sparkles, Zap, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';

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
    <section id="what-you-get" className="py-24 bg-gradient-to-br from-blue-600 via-purple-600 to-purple-700 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 text-center">
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6">
            <Sparkles className="w-5 h-5 text-white" />
            <span className="text-sm font-semibold text-white">THE SOLUTION</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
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
              <h3 className="text-2xl font-bold mb-4">What Makes This Different</h3>
              <div className="space-y-4 text-lg text-blue-50">
                <p>
                  Most people try to write scripts from scratch. Or they use basic AI prompts that give them generic fluff.
                </p>
                <p className="font-semibold text-white">
                  <strong>The One Thing</strong> playbook gives you the exact prompts and frameworks that produce usable drafts in minutes.
                </p>
                <p>
                  Not just any scripts. Scripts built on the <span className="font-bold text-white">Hook-Heart-Help-Hope framework</span> that connects with real human emotions first.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-left">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">The Result?</h4>
                <p className="text-blue-100">
                  Professional videos that sound natural and drive real business results. Build trust and generate consultations.
                </p>
              </div>
            </div>
          </div>

          {/* Right - Benefits List */}
          <div className="bg-white rounded-3xl p-8 shadow-2xl text-left">
            <h3 className="text-2xl font-bold text-black mb-6">What You'll Get:</h3>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-gray-700 text-lg">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Vision Statement */}
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-md rounded-full">
            <Zap className="w-5 h-5 text-yellow-300" />
            <span className="font-semibold">Imagine This...</span>
          </div>
          <p className="text-xl text-blue-50 leading-relaxed">
            Having a library of proven script templates ready to go. No more staring at blank pages. No more wondering if your message will land.
          </p>
          <p className="text-2xl font-bold">
            Just clear, step-by-step instructions that turn your expertise into videos that build trust and generate consultations.
          </p>
          <Button
            size="lg"
            className="text-lg px-8 py-7 bg-white text-purple-600 hover:bg-gray-50 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 mt-8"
          >
            GET INSTANT ACCESS - $47
          </Button>
        </div>
      </div>
    </section>
  );
}
