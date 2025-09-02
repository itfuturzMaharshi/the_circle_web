import React, { useState, useEffect } from 'react';
import { TrendingUp, BookOpen, Star, Target } from 'lucide-react';

const GrowthSeries = () => {
  const growthImages = [
    "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80"
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % growthImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const includes = [
    { title: "Growth Highlights", desc: "Revenue jumps, client wins, key expansions", icon: TrendingUp },
    { title: "Learning Moments", desc: "Insights from challenges and strategic pivots", icon: BookOpen },
    { title: "Member Spotlight", desc: "Monthly breakthrough stories and achievements", icon: Star },
    { title: "Next Steps", desc: "Strategic goals and action plans for upcoming month", icon: Target }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-white via-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gray-800">Monthly </span>
            <span className="text-red-500">Business Growth</span>
            <span className="text-gray-800"> Series</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Structured sessions designed to accelerate your business journey and celebrate collective success
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          <div className="relative group">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <img
                src={growthImages[currentImage]}
                alt="Business Growth"
                className="w-full h-96 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-8 left-8 text-white">
                <h4 className="text-2xl font-bold mb-2">Growth Session</h4>
                <p className="text-white/90">Transforming Businesses Together</p>
              </div>
            </div>
            
            {/* Floating Stats */}
            <div className="absolute -top-8 -right-8 bg-white rounded-2xl p-6 shadow-2xl border border-gray-200/50">
              <div className="text-center">
                <div className="text-3xl font-bold text-red-600">95%</div>
                <div className="text-sm text-gray-600">Growth Rate</div>
              </div>
            </div>
          </div>
          
          <div className="space-y-8">
            <h3 className="text-3xl font-bold text-gray-800 mb-8">What Each Session Includes:</h3>
            <div className="space-y-6">
              {includes.map((item, index) => (
                <div key={index} className="group">
                  <div className="flex items-start space-x-6 p-6 bg-white rounded-2xl shadow-lg border border-gray-200/50 transform group-hover:scale-105 transition-all duration-300">
                    <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h4>
                      <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GrowthSeries;