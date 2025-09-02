import React from 'react';
import { Calendar } from 'lucide-react';

const Gatherings = () => {
  const gatheringImages = [
    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=800&q=80"
  ];

  return (
    <section id="gatherings" className="py-24" style={{
      background: 'linear-gradient(to bottom right, var(--tw-gradient-from), #7f1d1d, #111827)',
      '--tw-gradient-from': '#111827',
      '--tw-gradient-to': '#111827'
    }}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            The Circle <span className="text-green-400">Gatherings</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Regular meetups that strengthen bonds, share experiences, and create lasting memories together
          </p>
        </div>
        
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {gatheringImages.map((image, index) => (
              <div key={index} className="relative group overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src={image}
                  alt={`Gathering ${index + 1}`}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h4 className="text-xl font-bold mb-2">Circle Event {index + 1}</h4>
                  <p className="text-white/90">Building Connections</p>
                </div>
                <div className="absolute top-6 right-6">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Gathering Stats */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <div className="text-4xl font-bold text-white mb-2">150+</div>
              <div className="text-gray-300">Active Members</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <div className="text-4xl font-bold text-white mb-2">24</div>
              <div className="text-gray-300">Monthly Events</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <div className="text-4xl font-bold text-white mb-2">95%</div>
              <div className="text-gray-300">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gatherings;