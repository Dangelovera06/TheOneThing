
import React from 'react';
import { AlertCircle, Clock, Frown, FileX } from 'lucide-react';

export default function ProblemSection() {
  const problems = [
    {
      icon: FileX,
      title: "Blank Page Paralysis",
      description: "Hours pass staring at an empty document, nothing good comes out"
    },
    {
      icon: Frown,
      title: "Robotic, Boring Scripts",
      description: "When you finally write something, it sounds generic and lifeless"
    },
    {
      icon: Clock,
      title: "Wasted Time",
      description: "Watching competitors get ahead while you struggle with writer's block"
    }
  ];

  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Ambient Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 text-center">
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/20 backdrop-blur-sm rounded-full mb-6 border border-red-500/30">
            <AlertCircle className="w-5 h-5 text-red-400" />
            <span className="text-sm font-semibold text-red-300">THE PROBLEM</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            The "Script Paralysis" Problem
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-6 text-lg text-gray-300 leading-relaxed mb-12">
          <p className="text-xl text-gray-200">
            You know video content works. You see others crushing it on social media and getting clients.
          </p>
          <p className="text-xl font-semibold text-white">
            But every time you sit down to write a script, you freeze up.
          </p>
          <p className="text-gray-300">
            The blank page stares back at you. Hours pass. Nothing good comes out.
          </p>
          <p className="text-gray-300">
            And when you finally write something, it sounds <span className="font-semibold text-white">robotic</span>. <span className="font-semibold text-white">Boring</span>. Like every other generic video out there.
          </p>
        </div>

        {/* Problem Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-2xl border-2 border-gray-800 hover:border-purple-600/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-red-600/20 to-red-500/10 rounded-xl flex items-center justify-center mb-4 border border-red-500/30 mx-auto">
                <problem.icon className="w-6 h-6 text-red-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{problem.title}</h3>
              <p className="text-gray-400">{problem.description}</p>
            </div>
          ))}
        </div>

        {/* Truth Bombs */}
        <div className="max-w-3xl mx-auto bg-gradient-to-r from-blue-900/30 to-purple-900/30 backdrop-blur-sm border-l-4 border-purple-500 p-8 rounded-r-2xl text-left"> {/* Added text-left to override parent text-center for this block */}
          <p className="text-xl text-gray-200 leading-relaxed mb-4">
            <span className="font-bold text-white">You're not lazy. You're not stupid.</span>
          </p>
          <p className="text-lg text-gray-300 mb-4">
            The real problem is you're missing the exact framework that turns ideas into scripts that actually persuade people to take action.
          </p>
          <p className="text-lg text-gray-300 mb-4">
            Without this system, you'll keep spinning your wheels. Watching competitors get ahead while you struggle with writer's block.
          </p>
          <p className="text-lg font-semibold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            It's not your fault the "just be authentic" advice doesn't work when you need real results.
          </p>
        </div>
      </div>
    </section>
  );
}
