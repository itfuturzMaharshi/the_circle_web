import React, { useState, useEffect } from "react";
import { Heart, Calendar } from "lucide-react";

const FamilyMoments = () => {
  const familyImages = [
    "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80", // Family hugging
    "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80", // Family picnic
    "https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&w=800&q=80", // Family cooking
    "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=800&q=80", // Family playing
    "https://images.unsplash.com/photo-1515169067868-5387ec95eeb5?auto=format&fit=crop&w=800&q=80", // Family outdoor
    "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=800&q=80", // Family celebration
    "https://images.unsplash.com/photo-1570304991331-d2d96b35d4bb?auto=format&fit=crop&w=800&q=80", // Family walk
    "https://images.unsplash.com/photo-1609220136736-443140cffec6?auto=format&fit=crop&w=800&q=80", // Family game time
    "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?auto=format&fit=crop&w=800&q=80", // Family beach
    "https://images.unsplash.com/photo-1542178243-bc20204b769f?auto=format&fit=crop&w=800&q=80", // Family garden
    "https://images.unsplash.com/photo-1593014874299-1fb00f0ca9ee?auto=format&fit=crop&w=800&q=80", // Family reading
    "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?auto=format&fit=crop&w=800&q=80", // Family breakfast
  ];

  const [currentMainImage, setCurrentMainImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMainImage((prev) => (prev + 1) % familyImages.length);
    }, 3000); // Changes every 3 seconds

    return () => clearInterval(interval);
  }, [familyImages.length]);

  return (
    <section className="py-24 bg-gradient-to-br from-white via-pink-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gray-800">Circle Moments with </span>
            <span className="text-red-500">Family</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Because business success is sweeter when shared with loved ones. Our
            family-inclusive events create bonds that extend beyond professional
            relationships.
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          {/* Image Gallery Layout */}
          <div className="grid lg:grid-cols-3 gap-6 mb-16">
            {/* Left side - Large featured image with carousel */}
            <div className="lg:col-span-2 relative group overflow-hidden rounded-3xl shadow-2xl">
              <img
                src={familyImages[currentMainImage]}
                alt="Featured Family Moment"
                className="w-full h-96 lg:h-[500px] object-cover transition-all duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-8 left-8 text-white">
                <h4 className="text-3xl font-bold mb-2">Family First</h4>
                <p className="text-white/90 text-lg">
                  Creating memories that last a lifetime
                </p>
              </div>
              {/* Carousel indicators */}
              <div className="absolute bottom-4 right-4 flex space-x-2">
                {familyImages.slice(0, 5).map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                      index === currentMainImage % 5 ? 'bg-white' : 'bg-white/50'
                    }`}
                  ></div>
                ))}
              </div>
            </div>

            {/* Right side - Two static images */}
            <div className="space-y-6">
              <div className="relative group overflow-hidden rounded-2xl shadow-xl">
                <img
                  src={familyImages[1]}
                  alt="Family Moment"
                  className="w-full h-60 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-semibold">Together We Grow</p>
                </div>
              </div>
              
              <div className="relative group overflow-hidden rounded-2xl shadow-xl">
                <img
                  src={familyImages[2]}
                  alt="Family Moment"
                  className="w-full h-60 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-semibold">Together We Grow</p>
                </div>
              </div>
            </div>
          </div>

          {/* Family Values Section */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-200/50">
              <h4 className="text-2xl font-bold text-gray-800 mb-6">
                Why Family Matters
              </h4>
              <div className="space-y-4">
                {[
                  "Stronger relationships build stronger businesses",
                  "Children learn entrepreneurship values early",
                  "Spouses become partners in growth journey",
                  "Work-life balance creates sustainable success",
                ].map((point, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <Heart className="w-5 h-5 text-red-500" />
                    <span className="text-gray-700">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-red-500 rounded-3xl p-8 text-white">
              <h4 className="text-2xl font-bold mb-6">Family Events</h4>
              <div className="space-y-4">
                {[
                  "Annual Family Picnic",
                  "Children's Day Celebrations",
                  "Cultural Festival Gatherings",
                  "Educational Workshops for Kids",
                ].map((event, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <Calendar className="w-5 h-5 text-white/80" />
                    <span>{event}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FamilyMoments;