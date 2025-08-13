import React from 'react';
import dev1 from '../../frontend/src/assets/asset/home.video.mp4';

function Home() {
  return (
    <div className="relative w-max w-full h-screen overflow-hidden pl-32">
      {/* Fullscreen Background Video */}
      <video
        src={dev1}
        autoPlay
        loop
        muted
        className="absolute inset-0 w-full h-full object-cover"
      />


      <div className="absolute inset-0 bg-black bg-opacity-60"></div>

      {/* Centered Text Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full w-full text-center px-4">
        <h1 className="text-5xl lg:text-6xl font-extrabold text-white mb-4 drop-shadow-md">
          Welcome to Thinkloop Admin Panel
        </h1>
        <p className="text-xl lg:text-2xl text-gray-200 max-w-2xl drop-shadow-md">
          Manage users, roles, and courses with ease on your powerful EdTech platform.
        </p>
      </div>
    </div>
  );
}

export default Home;
