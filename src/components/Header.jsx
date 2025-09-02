import React from "react";

const Header = () => {
  return (
    <header
      className="fixed top-4 left-4 right-4 z-50 transition-all duration-500 
      bg-white/95 backdrop-blur-xl shadow-2xl border border-gray-200/20 rounded-2xl"
    >
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <div className="flex items-center space-x-4">
            <div className="relative">
              <img
                src="/logo.png"
                alt="The CIRCLE Logo"
                className="w-20 h-14"
              />
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            {["Home", "About", "Pillars", "Gatherings", "Contact"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="font-medium transition-all duration-300 hover:scale-105 text-gray-700 hover:text-red-500"
                >
                  {item}
                </a>
              )
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
