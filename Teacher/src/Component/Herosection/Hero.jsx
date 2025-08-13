import React from 'react';
import devendra from '../../assets/asset/bd.jpg';

function Hero() {
  return (
    <section className="w-full bg-gradient-to-r from-white via-blue-50 to-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12">
        
        {/* Text Section */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight mb-4">
            Come <br /> Teach with <br /> Us
          </h1>
          <p className="text-gray-600 text-lg md:text-xl mb-6">
            Become an instructor and change lives <br className="hidden md:block" />
            including your own.
          </p>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg text-sm hover:bg-blue-700 transition duration-200">
            Get Started
          </button>
        </div>

        {/* Image Section */}
        <div className="flex-4 relative">
          <div className="relative rounded-l overflow-hidden shadow-2xl">
            <img
              src={devendra}
              alt="Hero Instructor"
              className="w-full min-h-full object-cover transition-transform duration-500 hover:scale-105"
            />
            {/* Optional overlay */}
            <div className="absolute inset-0 bg-black/10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

