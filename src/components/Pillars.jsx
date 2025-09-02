import React from 'react';
import { BookOpen, DollarSign, HandHeart } from 'lucide-react';

const Pillars = () => {
  const pillars = [
    {
      icon: BookOpen,
      title: "Learn",
      description: "Continuous learning for personal and professional growth through expert-led sessions and peer knowledge sharing.",
      features: ["Expert Workshops", "Skill Development", "Industry Insights", "Mentorship Programs"]
    },
    {
      icon: DollarSign,
      title: "Earn",
      description: "Growing together through strategic referrals, collaborative opportunities, and member support systems.",
      features: ["Business Referrals", "Partnership Opportunities", "Revenue Growth", "Market Expansion"]
    },
    {
      icon: HandHeart,
      title: "Concern",
      description: "Giving back through monthly philanthropic initiatives and community development programs.",
      features: ["Community Service", "Social Impact", "Charitable Initiatives", "Local Development"]
    }
  ];

  return (
    <section id="pillars" className="py-24" style={{
      background: 'linear-gradient(to bottom right, var(--tw-gradient-from), #7f1d1d, #111827)',
      '--tw-gradient-from': '#111827',
      '--tw-gradient-to': '#111827'
    }}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Our <span className="text-red-400">Three Pillars</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            The foundation of our community success and growth
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {pillars.map((pillar, index) => (
            <div key={index} className="group relative">
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl transform group-hover:scale-105 transition-all duration-500 h-full">
                <div className="w-20 h-20 bg-gradient-to-br from-white/20 to-white/10 rounded-2xl flex items-center justify-center mx-auto mb-8 border border-white/30 group-hover:bg-white/30 transition-all duration-300">
                  <pillar.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-6 text-center">{pillar.title}</h3>
                <p className="text-gray-300 text-center leading-relaxed mb-8">{pillar.description}</p>
                
                <div className="space-y-3">
                  {pillar.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pillars;