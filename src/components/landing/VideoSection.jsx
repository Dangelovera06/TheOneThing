import React, { useState, useEffect } from 'react';

export default function VideoSection() {
  const [currentVideo, setCurrentVideo] = useState(0);
  
  const videos = [
    { src: '/hero-video.mp4', title: 'Video 1' },
    { src: '/hero-video-alt.mp4', title: 'Video 2' }
  ];

  // Auto-scroll every 8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentVideo((prev) => (prev + 1) % videos.length);
    }, 8000);

    return () => clearInterval(interval);
  }, [videos.length]);

  return (
    <section className="py-12 bg-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-10 w-[300px] h-[300px] bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-10 w-[300px] h-[300px] bg-purple-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-2xl mx-auto px-6">
        {/* Video Auto-Scroll */}
        <div className="relative overflow-hidden">
          {/* Video Container with smooth horizontal scroll */}
          <div 
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${currentVideo * 100}%)` }}
          >
            {videos.map((video, index) => (
              <div
                key={index}
                className="w-full flex-shrink-0"
              >
                <div className="rounded-xl overflow-hidden border border-purple-500/30 shadow-xl shadow-purple-500/20">
                  <video
                    className="w-full h-auto"
                    autoPlay
                    muted
                    loop
                    playsInline
                  >
                    <source src={video.src} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>
            ))}
          </div>

          {/* Progress Dots */}
          <div className="flex justify-center gap-2 mt-4">
            {videos.map((_, index) => (
              <div
                key={index}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  index === currentVideo
                    ? 'bg-purple-500 w-8'
                    : 'bg-gray-700 w-1.5'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

