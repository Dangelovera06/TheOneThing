import React from 'react';
import { Briefcase, Users, TrendingUp, GraduationCap, Building2 } from 'lucide-react';

export default function TargetAudienceSection() {
  const audiences = [
    {
      icon: Users,
      title: "Business Coaches & Consultants",
      description: "Stop struggling with content creation and start generating qualified leads through authority videos.",
      gradient: "from-blue-500 to-blue-600"
    },
    {
      icon: Briefcase,
      title: "Service-Based Entrepreneurs",
      description: "Turn your expertise into persuasive video content that pre-sells your high-ticket services.",
      gradient: "from-purple-500 to-purple-600"
    },
    {
      icon: TrendingUp,
      title: "Content Creators & Marketers",
      description: "Scale your video production with AI tools while maintaining authentic, converting messaging.",
      gradient: "from-indigo-500 to-indigo-600"
    },
    {
      icon: GraduationCap,
      title: "Course Creators & Educators",
      description: "Build trust and authority through clear explainer videos that showcase your knowledge.",
      gradient: "from-violet-500 to-violet-600"
    },
    {
      icon: Building2,
      title: "Agency Owners & Freelancers",
      description: "Offer video script services to clients or create your own marketing videos that actually work.",
      gradient: "from-pink-500 to-pink-600"
    }
  ];

  return (
    <section id="for-who" className="py-24 bg-black relative overflow-hidden">
      {/* Ambient Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-10 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-10 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 text-center">
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm rounded-full mb-6 border border-blue-500/30">
            <span className="text-sm font-semibold text-blue-300">
              WHO THIS IS FOR
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Perfect for These Professionals
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Whether you're building authority, scaling your business, or serving clients - this playbook is your shortcut to professional video content.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 gap-6 text-left">
          {audiences.map((audience, index) => (
            <div
              key={index}
              className="group bg-gray-900/50 backdrop-blur-sm border-2 border-gray-800 rounded-3xl p-6 hover:border-purple-600/50 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="flex flex-col md:flex-row items-center gap-6">
                {/* Icon */}
                <div className={`w-16 h-16 flex-shrink-0 bg-gradient-to-r ${audience.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <audience.icon className="w-8 h-8 text-white" />
                </div>
                
                {/* Text Content */}
                <div className="flex-grow text-center md:text-left">
                  <h3 className="text-xl font-bold text-white mb-1">
                    {audience.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {audience.description}
                  </p>
                </div>

                {/* Arrow */}
                <div className="hidden lg:block text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform -translate-x-4 group-hover:translate-x-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social Proof */}
        <div id="proof" className="mt-20 bg-gradient-to-r from-blue-900/30 to-purple-900/30 backdrop-blur-sm rounded-3xl p-12 text-center border border-blue-500/20">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-6">
              Join 500+ Entrepreneurs Already Creating Converting Videos
            </h3>
            <div className="flex flex-wrap justify-center gap-8 items-center">
              <div className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">500+</div>
                <div className="text-sm text-gray-400 mt-2">Students Trained</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">10K+</div>
                <div className="text-sm text-gray-400 mt-2">Scripts Generated</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">4.9★</div>
                <div className="text-sm text-gray-400 mt-2">Average Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}