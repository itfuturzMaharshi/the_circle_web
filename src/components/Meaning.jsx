import React from "react";
import { Users, TrendingUp } from "lucide-react";

const Meaning = () => {
  return (
    <section className="py-24 relative overflow-hidden min-h-screen flex items-center">
      {/* Professional Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-100"></div>

      {/* CSS Circle Pattern Background */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            radial-gradient(circle at 25% 25%, rgba(239, 68, 68, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 75% 25%, rgba(34, 197, 94, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 25% 75%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 75% 75%, rgba(239, 68, 68, 0.1) 0%, transparent 50%)
          `,
          backgroundSize: "200px 200px, 200px 200px, 200px 200px, 200px 200px",
          backgroundPosition: "0 0, 100px 0, 0 100px, 100px 100px",
        }}
      ></div>

      {/* Additional Decorative Circle Pattern */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            repeating-conic-gradient(from 0deg at 50% 50%, 
              rgba(239, 68, 68, 0.05) 0deg 30deg, 
              transparent 30deg 60deg, 
              rgba(34, 197, 94, 0.05) 60deg 90deg, 
              transparent 90deg 120deg, 
              rgba(59, 130, 246, 0.05) 120deg 150deg, 
              transparent 150deg 180deg
            )
          `,
          backgroundSize: "400px 400px",
        }}
      ></div>

      {/* Geometric Circle Dots Pattern */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage: `
            radial-gradient(circle, rgba(239, 68, 68, 0.2) 2px, transparent 2px),
            radial-gradient(circle, rgba(34, 197, 94, 0.2) 1px, transparent 1px),
            radial-gradient(circle, rgba(59, 130, 246, 0.2) 1.5px, transparent 1.5px)
          `,
          backgroundSize: "60px 60px, 40px 40px, 80px 80px",
          backgroundPosition: "0 0, 20px 20px, 40px 40px",
        }}
      ></div>

      {/* Floating Geometric Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-32 h-32 border-2 border-red-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-32 right-32 w-24 h-24 border-2 border-blue-200 rounded-full opacity-30 animate-bounce"></div>
        <div className="absolute top-1/3 right-1/4 w-16 h-16 border-2 border-green-200 rounded-full opacity-25 animate-ping"></div>
        <div className="absolute bottom-1/4 left-1/3 w-20 h-20 bg-gradient-to-br from-red-100 to-red-200 rounded-full opacity-20 animate-pulse"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-16">
            {/* Main Heading */}
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
                The Meaning Behind{" "}
                <span className="text-red-500 relative inline-block">
                  "The Circle"
                  <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-red-400 to-red-600 rounded-full"></div>
                  {/* Decorative circles around the text */}
                  <div className="absolute -top-4 -left-4 w-3 h-3 bg-red-300 rounded-full opacity-60 animate-pulse"></div>
                  <div className="absolute -top-2 -right-6 w-2 h-2 bg-red-400 rounded-full opacity-80 animate-bounce"></div>
                </span>
              </h2>
            </div>

            {/* Three Concept Cards */}
            <div className="grid md:grid-cols-3 gap-8 lg:gap-12 mt-20">
              {/* Completeness Card */}
              <div className="group relative">
                <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 lg:p-10 shadow-xl border border-gray-200/50 transform group-hover:scale-105 group-hover:-translate-y-4 transition-all duration-500 h-full relative overflow-hidden">
                  {/* Enhanced Background Pattern for Card */}
                  <div
                    className="absolute top-0 right-0 w-32 h-32 opacity-5"
                    style={{
                      backgroundImage: `radial-gradient(circle, rgba(239, 68, 68, 0.3) 30%, transparent 30%)`,
                      backgroundSize: "20px 20px",
                    }}
                  ></div>

                  <div className="w-16 h-16 bg-red-500 rounded-lg flex items-center justify-center mx-auto mb-8 shadow-lg group-hover:shadow-2xl group-hover:scale-110 transition-all duration-300 relative">
                    <div className="w-8 h-8 border-2 border-white rounded-full"></div>
                    {/* Small decorative circles */}
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-300 rounded-full opacity-70"></div>
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-6 group-hover:text-red-600 transition-colors">
                    Completeness
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    Every member brings unique value, creating a complete
                    ecosystem of business growth.
                  </p>

                  {/* Hover Effect Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-red-50 to-red-100 rounded-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 -z-10"></div>
                </div>
              </div>

              {/* Unity Card */}
              <div className="group relative">
                <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 lg:p-10 shadow-xl border border-gray-200/50 transform group-hover:scale-105 group-hover:-translate-y-4 transition-all duration-500 h-full relative overflow-hidden">
                  {/* Enhanced Background Pattern for Card */}
                  <div
                    className="absolute top-0 right-0 w-32 h-32 opacity-5"
                    style={{
                      backgroundImage: `radial-gradient(circle, rgba(34, 197, 94, 0.3) 30%, transparent 30%)`,
                      backgroundSize: "20px 20px",
                    }}
                  ></div>

                  <div className="w-16 h-16 bg-green-500 rounded-lg flex items-center justify-center mx-auto mb-8 shadow-lg group-hover:shadow-2xl group-hover:scale-110 transition-all duration-300 relative">
                    <Users className="w-8 h-8 text-white" />
                    {/* Small decorative circles */}
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-300 rounded-full opacity-70"></div>
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-6 group-hover:text-green-600 transition-colors">
                    Unity
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    Stronger together, we support each other's journey towards
                    success and fulfillment.
                  </p>

                  {/* Hover Effect Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-green-100 rounded-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 -z-10"></div>
                </div>
              </div>

              {/* Infinity Card */}
              <div className="group relative">
                <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 lg:p-10 shadow-xl border border-gray-200/50 transform group-hover:scale-105 group-hover:-translate-y-4 transition-all duration-500 h-full relative overflow-hidden">
                  {/* Enhanced Background Pattern for Card */}
                  <div
                    className="absolute top-0 right-0 w-32 h-32 opacity-5"
                    style={{
                      backgroundImage: `radial-gradient(circle, rgba(59, 130, 246, 0.3) 30%, transparent 30%)`,
                      backgroundSize: "20px 20px",
                    }}
                  ></div>

                  <div className="w-16 h-16 bg-blue-500 rounded-lg flex items-center justify-center mx-auto mb-8 shadow-lg group-hover:shadow-2xl group-hover:scale-110 transition-all duration-300 relative">
                    <TrendingUp className="w-8 h-8 text-white" />
                    {/* Small decorative circles */}
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-300 rounded-full opacity-70"></div>
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-6 group-hover:text-blue-600 transition-colors">
                    Infinity
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    Endless possibilities for growth, learning, and making a
                    positive impact.
                  </p>

                  {/* Hover Effect Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 -z-10"></div>
                </div>
              </div>
            </div>

            {/* Additional Quote Section */}
            <div className="mt-20 max-w-4xl mx-auto">
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 lg:p-12 shadow-xl border border-gray-200/50 relative overflow-hidden">
                {/* Circle pattern background for quote section */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: `
                      radial-gradient(circle at 20% 20%, rgba(239, 68, 68, 0.2) 0%, transparent 50%),
                      radial-gradient(circle at 80% 80%, rgba(59, 130, 246, 0.2) 0%, transparent 50%),
                      radial-gradient(circle at 40% 60%, rgba(34, 197, 94, 0.2) 0%, transparent 50%)
                    `,
                    backgroundSize: "150px 150px",
                  }}
                ></div>
                <div className="relative z-10">
                  <p className="text-xl lg:text-2xl text-gray-700 italic leading-relaxed mb-4">
                    "The Circle symbolizes{" "}
                    <strong className="text-red-600 relative">
                      completeness
                      <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-red-300 rounded"></span>
                    </strong>
                    ,{" "}
                    <strong className="text-green-600 relative">
                      unity
                      <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-green-300 rounded"></span>
                    </strong>
                    , and{" "}
                    <strong className="text-blue-600 relative">
                      infinity
                      <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-300 rounded"></span>
                    </strong>
                    ."
                  </p>
                  <p className="text-lg text-gray-600">
                    Everything begins at the center and extends outward—just
                    like our journey of growth and support.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Meaning;
