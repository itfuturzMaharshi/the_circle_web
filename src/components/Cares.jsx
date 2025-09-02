import React, { useState, useEffect } from 'react';
import { Heart, Users, HandHeart, CheckCircle } from 'lucide-react';

const Cares = () => {
  const caresImages = [
    "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=800&q=80"
  ];

  const [currentImage, setCurrentImage] = useState(0);
  const [startAnimation, setStartAnimation] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % caresImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Start animation immediately on component mount
  useEffect(() => {
    setStartAnimation(true);
  }, []);

  const impacts = [
    { number: 500, suffix: "+", label: "Lives Impacted", icon: Heart, prefix: "" },
    { number: 25, suffix: "+", label: "Communities Served", icon: Users, prefix: "" },
    { number: 10, suffix: "L+", label: "Funds Raised", icon: HandHeart, prefix: "₹" },
    { number: 50, suffix: "+", label: "Projects Completed", icon: CheckCircle, prefix: "" }
  ];

  // Counter component for one-time animated numbers on page load
  const AnimatedCounter = ({ targetNumber, prefix, suffix, delay = 0 }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      if (!startAnimation) return;

      const startCountAnimation = () => {
        const duration = 2000;
        const startTime = performance.now();

        const animate = (currentTime) => {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          
          const easeOutQuart = 1 - Math.pow(1 - progress, 4);
          const currentCount = Math.floor(easeOutQuart * targetNumber);
          
          setCount(currentCount);
          
          if (progress < 1) {
            requestAnimationFrame(animate);
          } else {
            setCount(targetNumber);
          }
        };
        
        requestAnimationFrame(animate);
      };

      const timer = setTimeout(startCountAnimation, delay);
      return () => clearTimeout(timer);
    }, [startAnimation, targetNumber, delay]);

    return (
      <span className="text-3xl font-bold text-gray-800 mb-2">
        {prefix}{count}{suffix}
      </span>
    );
  };

  return (
    <section className="py-24 bg-gradient-to-br from-white via-blue-50 to-green-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gray-800">The Circle </span>
            <span className="text-red-500">Cares</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Beyond business success, we're committed to making a meaningful impact in our communities
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto mb-16">
          <div className="space-y-8">
            <div className="space-y-6">
              {['Monthly community outreach programs', 'Educational support initiatives', 'Healthcare and wellness programs', 'Environmental sustainability projects'].map((item, index) => (
                <div key={index} className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-lg text-gray-700 group-hover:text-red-600 transition-colors">{item}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <img
                src={caresImages[currentImage]}
                alt="Community Care"
                className="w-full h-96 object-cover transition-transform duration-500 hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            </div>
          </div>
        </div>

        {/* Impact Statistics with Page Load Animation */}
        <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {impacts.map((impact, index) => (
            <div key={index} className="text-center group">
              <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-200/50 transform group-hover:scale-105 transition-all duration-300">
                <div className="w-16 h-16 bg-red-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <impact.icon className="w-8 h-8 text-white" />
                </div>
                <div className="mb-2">
                  <AnimatedCounter 
                    targetNumber={impact.number}
                    prefix={impact.prefix}
                    suffix={impact.suffix}
                    delay={index * 200} // Stagger animation
                  />
                </div>
                <div className="text-gray-600">{impact.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cares;