import React from 'react';
import dev40 from '../../assets/asset/bs.png';

function Textcard6() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-12 gap-8 w-full">
      
      {/* Left: Text Section */}
      <div className="w-full md:w-1/2 text-center md:text-left">
        <h6 className="text-4xl md:text-5xl font-bold leading-tight text-black mb-5 ml-25">
          AI for <br />
          Business <br />
          Leaders
        </h6>
        <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-6 ml-25">
          Build an AI-habit for you and <br />
          your team that builds hands- <br />
          on skills to help you lead <br />
          effectively
        </p>
        <button className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition ml-25">
          Start Learning
        </button>
      </div>

      {/* Right: Image Section */}
      <div className="w-full md:w-1/2 flex justify-center md:justify-end ml-25">
        <img
          src={dev40}
          alt="AI Stack"
          className="w-full max-w-[500px] object-contain"
        />
      </div>
    </div>
  );
}

export default Textcard6;
