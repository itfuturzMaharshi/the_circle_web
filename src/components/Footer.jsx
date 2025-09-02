import React from "react";
import { Mail, Users } from "lucide-react";
import "@fortawesome/fontawesome-free/css/all.min.css";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M20 20c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20zm-30 0c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10-10-4.477-10-10z'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "40px 40px",
          }}
        ></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Logo + About */}
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg">
                <div className="w-8 h-8 border-2 border-white rounded-lg"></div>
              </div>
              <h3 className="text-2xl font-bold">The CIRCLE</h3>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Building powerful business communities through collaboration,
              learning, and social impact across industries.
            </p>

            {/* Social Media Icons */}
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 hover:bg-red-600 rounded-lg flex items-center justify-center transition-colors cursor-pointer"
              >
                <i className="fab fa-facebook-f text-white text-lg"></i>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 hover:bg-red-600 rounded-lg flex items-center justify-center transition-colors cursor-pointer"
              >
                <i className="fab fa-instagram text-white text-lg"></i>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 hover:bg-red-600 rounded-lg flex items-center justify-center transition-colors cursor-pointer"
              >
                <i className="fab fa-twitter text-white text-lg"></i>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 hover:bg-red-600 rounded-lg flex items-center justify-center transition-colors cursor-pointer"
              >
                <i className="fab fa-linkedin-in text-white text-lg"></i>
              </a>
            </div>
          </div>

          {/* Our Pillars */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-white">Our Pillars</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="hover:text-red-400 transition-colors cursor-pointer">
                Learn
              </li>
              <li className="hover:text-red-400 transition-colors cursor-pointer">
                Earn
              </li>
              <li className="hover:text-red-400 transition-colors cursor-pointer">
                Concern
              </li>
            </ul>
          </div>

          {/* Core Values */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-white">Core Values</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="hover:text-red-400 transition-colors cursor-pointer">
                Collaboration
              </li>
              <li className="hover:text-red-400 transition-colors cursor-pointer">
                Open Communication
              </li>
              <li className="hover:text-red-400 transition-colors cursor-pointer">
                Inclusiveness
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-white">Contact Info</h4>
            <div className="space-y-4 text-gray-400">
              <div className="flex items-center space-x-3 hover:text-red-400 transition-colors cursor-pointer">
                <Mail className="w-5 h-5" />
                <span>thecircle0510@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3 hover:text-red-400 transition-colors cursor-pointer">
                <Users className="w-5 h-5" />
                <span>@thecircle.baroda</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 pt-8 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400">
              &copy; 2024 The Circle. All rights reserved. Building infinite
              possibilities for business growth.
            </p>
            <div className="flex space-x-6 text-gray-400">
              <a href="#" className="hover:text-red-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-red-400 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-red-400 transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
