import React from 'react';
import { Mail, Users, BookOpen, ArrowRight } from 'lucide-react';

const CallToAction = () => {
  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-red-600 via-red-700 to-red-800 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.3'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }}></div>
      </div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="space-y-6">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Ready to be part of something <span className="text-yellow-300">extraordinary</span>?
            </h2>
            <h3 className="text-3xl md:text-4xl text-white/90 mb-8">
              Let's <span className="text-yellow-300 font-bold">Learn</span>, <span className="text-green-300 font-bold">Earn</span>, and Show <span className="text-blue-300 font-bold">Concern</span>—together.
            </h3>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl transform hover:scale-105 transition-all duration-300">
              <Mail className="w-12 h-12 mx-auto mb-6 text-white" />
              <h4 className="text-2xl font-bold text-white mb-4">Email Us</h4>
              <p className="text-white/90 text-lg">thecircle0510@gmail.com</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl transform hover:scale-105 transition-all duration-300">
              <Users className="w-12 h-12 mx-auto mb-6 text-white" />
              <h4 className="text-2xl font-bold text-white mb-4">Follow Us</h4>
              <p className="text-white/90 text-lg">@thecircle.baroda</p>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 mt-12">
            <button className="group bg-white text-red-600 hover:bg-gray-100 px-12 py-4 rounded-full font-bold text-lg transform hover:scale-105 transition-all duration-300 shadow-2xl flex items-center space-x-3">
              <span>Join Us Today</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-red-600 px-12 py-4 rounded-full font-bold text-lg transition-all duration-300 flex items-center space-x-3">
              <BookOpen className="w-6 h-6" />
              <span>Learn More</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;