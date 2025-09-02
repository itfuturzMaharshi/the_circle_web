import React from 'react';
import { Network, Heart, Shield } from 'lucide-react';

const CoreValues = () => {
  const values = [
    { 
      icon: Network, 
      title: "Collaboration", 
      description: "Working together to achieve extraordinary results through shared knowledge and resources.",
      bgColor: "bg-blue-500",
      iconColor: "text-white"
    },
    { 
      icon: Heart, 
      title: "Open Communication", 
      description: "Building trust through transparent, honest, and respectful dialogue in all interactions.",
      bgColor: "bg-purple-500",
      iconColor: "text-white"
    },
    { 
      icon: Shield, 
      title: "Inclusiveness", 
      description: "Embracing diversity and creating opportunities for everyone to thrive and contribute.",
      bgColor: "bg-teal-600",
      iconColor: "text-white"
    }
  ];

  return (
    <section className="py-56 bg-gray-50 relative overflow-hidden">
      {/* 3D Pattern Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50"></div>
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.15) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(147, 51, 234, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 40% 80%, rgba(16, 185, 129, 0.1) 0%, transparent 50%),
              linear-gradient(135deg, transparent 25%, rgba(59, 130, 246, 0.05) 25%, rgba(59, 130, 246, 0.05) 50%, transparent 50%, transparent 75%, rgba(147, 51, 234, 0.05) 75%)
            `,
            backgroundSize: '60px 60px, 80px 80px, 100px 100px, 40px 40px'
          }}
        ></div>
      </div>

      {/* Floating geometric shapes */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute top-40 right-20 w-16 h-16 bg-purple-200 transform rotate-45 opacity-20 animate-bounce"></div>
      <div className="absolute bottom-40 left-20 w-24 h-24 bg-teal-200 rounded-lg opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-18 h-18 bg-red-200 rounded-full opacity-20 animate-bounce"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gray-800">Our </span>
            <span className="text-red-500">Core Values</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            The fundamental principles that guide our community and drive our success
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {values.map((value, index) => (
            <div key={index} className="group relative">
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-gray-200/50 transform group-hover:scale-105 group-hover:-translate-y-2 group-hover:shadow-2xl transition-all duration-500 h-full relative overflow-hidden">
                {/* Card gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-white via-transparent to-gray-50/30 pointer-events-none"></div>
                
                <div className={`w-16 h-16 ${value.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg relative z-10 group-hover:shadow-xl transition-shadow duration-300`}>
                  <value.icon className={`w-8 h-8 ${value.iconColor}`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center relative z-10">{value.title}</h3>
                <p className="text-gray-600 text-center text-sm leading-relaxed relative z-10">{value.description}</p>
                
                {/* Subtle card accent */}
                <div className={`absolute top-0 left-0 w-full h-1 ${value.bgColor} opacity-50`}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreValues;