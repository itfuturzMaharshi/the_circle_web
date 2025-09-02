import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  Play,
  Users,
  TrendingUp,
  Award,
  Globe,
} from "lucide-react";

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroImages = [
    {
      src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80",
      text: "Modern Office Workspace 1",
    },
    {
      src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1920&q=80",
      text: "Modern Office Workspace 2",
    },
    {
      src: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1920&q=80",
      text: "Modern Office Workspace 3",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const achievements = [
    { icon: Users, number: "500+", label: "Active Members" },
    { icon: TrendingUp, number: "95%", label: "Growth Rate" },
    { icon: Award, number: "50+", label: "Success Stories" },
    { icon: Globe, number: "25+", label: "Cities Connected" },
  ];

  return (
    <section id="home" className="min-h-screen relative overflow-hidden">
      {/* Dynamic Background with Professional Overlay */}
      <div className="absolute inset-0">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <img
              src={image.src}
              alt={image.text}
              className="w-full h-full object-cover"
            />
            {/* Adjusted gradient overlay for better text visibility */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-red-900/60"></div>
          </div>
        ))}
      </div>

      {/* Content Section - Moved to left side */}
      <div className="container mx-auto px-4 min-h-screen flex items-center relative z-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
          {/* Content on the left side */}
          <div className="space-y-10 text-white text-left">
            <div className="space-y-6">
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-tight">
                <span className="text-white drop-shadow-2xl">The </span>
                <span className="text-red-600">Circle</span>
              </h1>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-100 drop-shadow-xl">
                Infinite Possibilities for
                <span className="block font-semibold text-white mt-2">
                  Business Growth
                </span>
              </h2>
            </div>

            <p className="text-xl md:text-2xl text-gray-50 leading-relaxed max-w-2xl font-bold drop-shadow-lg">
              Join an{" "}
              <span className="text-red-700 font-bold">
                exclusive business community
              </span>{" "}
              where collaboration meets innovation. Together, we build lasting
              relationships, share knowledge, and create exponential growth
              opportunities.
            </p>

            <div className="flex flex-wrap gap-6">
              <button className="group relative bg-red-600 hover:bg-red-700 text-white px-12 py-5 rounded-full font-bold text-lg transform hover:scale-105 transition-all duration-300 shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-white/20 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                <div className="relative flex items-center space-x-3">
                  <span>Join The Circle</span>
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </div>
              </button>

              <button className="group bg-white text-gray-900 border-2 border-white hover:bg-gray-100 hover:border-gray-200 px-12 py-5 rounded-full font-bold text-lg transition-all duration-300 shadow-xl">
                <div className="flex items-center space-x-3">
                  <Play className="w-6 h-6 group-hover:scale-110 transition-transform text-gray-900" />
                  <span>Watch Our Story</span>
                </div>
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
              {achievements.map((achievement, index) => (
                <div key={index} className="text-center group">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                    <achievement.icon className="w-8 h-8 text-red-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                    <div className="text-2xl font-bold text-white mb-1">
                      {achievement.number}
                    </div>
                    <div className="text-sm text-gray-300 font-medium">
                      {achievement.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Empty space for right side */}
          <div className="hidden lg:block"></div>
        </div>
      </div>

      {/* Carousel Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-30">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-300 ${
              index === currentSlide
                ? "w-8 h-3 bg-white rounded-full"
                : "w-3 h-3 bg-white/50 rounded-full hover:bg-white/70"
            }`}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
