import React from "react";
import { Calendar } from "lucide-react";

const Celebrations = () => {
  const celebrationImages = [
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=800&q=80",
  ];

  const celebrations = [
    {
      name: "Foundation Day",
      desc: "Celebrating our journey and milestones achieved together",
      date: "May 10th",
      gradient: "linear-gradient(to bottom right, #3b82f6, #2563eb)", // blue
    },
    {
      name: "Phoolon Ki Holi",
      desc: "A colorful celebration of unity and friendship",
      date: "March",
      gradient: "linear-gradient(to bottom right, #ec4899, #db2777)", // pink
    },
    {
      name: "Independence Day",
      desc: "Honoring our nation and entrepreneurial spirit",
      date: "August 15th",
      gradient: "linear-gradient(to bottom right, #22c55e, #16a34a)", // green
    },
  ];

  return (
    <section
      className="py-24"
      style={{
        background:
          "linear-gradient(to bottom right, #111827, #7f1d1d, #111827)",
      }}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Meeting <span className=" text-green-600">Celebrations</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Special occasions that bring our community together in joy and
            shared purpose
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          {/* Left side images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {celebrationImages.map((image, index) => (
                <div
                  key={index}
                  className={`${
                    index === 0 ? "col-span-2" : ""
                  } relative group overflow-hidden rounded-2xl shadow-2xl`}
                >
                  <img
                    src={image}
                    alt={`Celebration ${index + 1}`}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Right side celebrations */}
          <div className="space-y-8">
            <h3 className="text-3xl font-bold text-white mb-8">
              Special Occasions We Celebrate:
            </h3>
            <div className="space-y-6">
              {celebrations.map((celebration, index) => (
                <div key={index} className="group">
                  <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl transform group-hover:scale-105 transition-all duration-300">
                    <div className="flex items-start space-x-6">
                      <div
                        className="w-16 h-16 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0"
                        style={{
                          backgroundImage: celebration.gradient,
                        }}
                      >
                        <Calendar className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-2xl font-bold text-white">
                            {celebration.name}
                          </h4>
                          <span className="text-red-400 font-semibold">
                            {celebration.date}
                          </span>
                        </div>
                        <p className="text-gray-300 leading-relaxed">
                          {celebration.desc}
                        </p>
                      </div>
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

export default Celebrations;
