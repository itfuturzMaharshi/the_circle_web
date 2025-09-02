import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Network,
  BookOpen,
  Heart,
  TrendingUp,
} from "lucide-react";

const SetsApart = () => {
  const [activeCard, setActiveCard] = useState(0);

  const features = [
    {
      title: "Beyond Networking",
      description:
        "We build genuine relationships that last beyond business transactions, creating a family of entrepreneurs.",
      icon: Network,
      highlight: "Authentic Relationships",
    },
    {
      title: "Knowledge Excellence",
      description:
        "Regular educational sessions through our Knowledge Series & Business Growth Series to keep members ahead.",
      icon: BookOpen,
      highlight: "Continuous Learning",
    },
    {
      title: "Social Impact",
      description:
        "Deep-rooted commitment to personal development and making a positive difference in society.",
      icon: Heart,
      highlight: "Community First",
    },
    {
      title: "Innovation Focus",
      description:
        "Embracing cutting-edge business practices and technologies to drive future growth and success.",
      icon: TrendingUp,
      highlight: "Future Ready",
    },
  ];

  // Auto-swipe functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCard((prevCard) => (prevCard + 1) % features.length);
    }, 4000); // Changes every 4 seconds

    return () => clearInterval(interval);
  }, [features.length]);

  const goToNext = () => {
    setActiveCard((prevCard) => (prevCard + 1) % features.length);
  };

  const goToPrev = () => {
    setActiveCard(
      (prevCard) => (prevCard - 1 + features.length) % features.length
    );
  };

  return (
    <section
      className="py-24"
      style={{
        background:
          "linear-gradient(to bottom right, var(--tw-gradient-from), #7f1d1d, #111827)",
        "--tw-gradient-from": "#111827",
        "--tw-gradient-to": "#111827",
      }}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            What <span className="text-red-400">Sets Us Apart</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover what makes The Circle the premier choice for business
            professionals
          </p>
        </div>

        {/* Swipeable Cards Container */}
        <div className="max-w-6xl mx-auto">
          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${activeCard * 100}%)` }}
            >
              {features.map((feature, index) => (
                <div key={index} className="w-full flex-shrink-0 px-4">
                  <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-12 border border-white/20 shadow-2xl transform hover:scale-105 transition-all duration-500">
                    <div className="text-center space-y-8">
                      <div className="w-24 h-24 bg-gradient-to-br from-white/20 to-white/10 rounded-2xl flex items-center justify-center mx-auto border border-white/30">
                        <feature.icon className="w-12 h-12 text-white" />
                      </div>
                      <div className="space-y-4">
                        <h3 className="text-3xl font-bold text-white">
                          {feature.title}
                        </h3>
                        <div className="text-red-400 font-semibold text-lg">
                          {feature.highlight}
                        </div>
                        <p className="text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center mt-12 space-x-4">
            <button
              onClick={goToPrev}
              className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors border border-white/30"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <div className="flex space-x-2 items-center">
              {features.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveCard(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === activeCard ? "bg-white scale-125" : "bg-white/50"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={goToNext}
              className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors border border-white/30"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SetsApart;
