import React from "react";
import { Target, Users, CheckCircle } from "lucide-react";

const MissionVision = () => {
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
            Our <span className="text-red-400">Mission</span> and{" "}
            <span className="text-green-400">Vision</span>
          </h2>
        </div>

        <div className="max-w-7xl mx-auto space-y-24">
          {/* Mission */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-20 h-20 bg-cyan-950 rounded-2xl flex items-center justify-center shadow-2xl">
                  <Target className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-4xl font-bold text-white">Mission</h3>
              </div>
              <p className="text-xl text-gray-300 leading-relaxed">
                Empowering entrepreneurs and professionals through
                collaboration, knowledge sharing, and social impact. We create
                meaningful connections that drive business growth and personal
                development.
              </p>
              <div className="space-y-4">
                {[
                  "Strategic Collaboration",
                  "Knowledge Excellence",
                  "Social Impact",
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-400" />
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative group">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80"
                alt="Mission"
                className="w-full h-96 object-cover rounded-3xl shadow-2xl transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-3xl"></div>
            </div>
          </div>

          {/* Vision */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative group lg:order-first">
              <img
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=800&q=80"
                alt="Vision"
                className="w-full h-96 object-cover rounded-3xl shadow-2xl transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-3xl"></div>
            </div>

            <div className="space-y-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-20 h-20  bg-green-600 rounded-2xl flex items-center justify-center shadow-2xl">
                  <Users className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-4xl font-bold text-white">Vision</h3>
              </div>
              <p className="text-xl text-gray-300 leading-relaxed">
                To build the most powerful, inclusive business community that
                fosters mutual growth, innovation, and positive social
                contribution across all industries.
              </p>
              <div className="space-y-4">
                {[
                  "Global Network",
                  "Sustainable Growth",
                  "Community Impact",
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-400" />
                    <span className="text-gray-300">{item}</span>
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

export default MissionVision;
