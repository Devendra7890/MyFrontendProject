// import React from 'react';

// const Card7 = () => {
//   return (
//     <div className="bg-white max-w-5xl mx-auto px-6 md:px-12 py-12 text-center rounded-lg shadow-sm space-y-8">
//       {/* Header */}
//       <div className="text-sm font-semibold text-gray-600 tracking-wide uppercase">
//         Booz │ Allen │ Hamilton
//       </div>

//       {/* Title */}
//       <h2 className="text-2xl md:text-3xl font-bold text-gray-900 leading-snug">
//         Booz Allen Hamilton Unlocks Talent Retention and Productivity Through Upskilling
//       </h2>

//       {/* Stats */}
//       <div className="flex flex-col md:flex-row justify-center gap-10 mt-6">
//         <div className="text-center">
//           <span className="text-4xl font-bold text-purple-600">93%</span>
//           <p className="text-gray-600 mt-2">
//             retention rate among participating employees
//           </p>
//         </div>
//         <div className="text-center">
//           <span className="text-4xl font-bold text-purple-600">65%</span>
//           <p className="text-gray-600 mt-2">
//             of learners noted a positive impact on their productivity
//           </p>
//         </div>
//       </div>

//       {/* Read Story Button */}
//       <button className="mt-6 bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700 transition">
//         Read full story →
//       </button>

//       {/* Carousel Controls */}
//       <div className="flex items-center justify-center gap-4 mt-10">
//         <button className="w-10 h-10 rounded-full border border-gray-300 hover:bg-gray-100 text-lg">
//           ←
//         </button>

//         <div className="flex gap-2">
//           <span className="w-3 h-3 rounded-full bg-purple-600"></span>
//           <span className="w-3 h-3 rounded-full bg-gray-300"></span>
//           <span className="w-3 h-3 rounded-full bg-gray-300"></span>
//           <span className="w-3 h-3 rounded-full bg-gray-300"></span>
//         </div>

//         <button className="w-10 h-10 rounded-full border border-gray-300 hover:bg-gray-100 text-lg">
//           →
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Card7;


import React from 'react';
import { FaArrowUp } from 'react-icons/fa';

const Card7 = () => {
  // 🧠 Function to scroll to top
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative bg-white max-w-5xl mx-auto px-6 md:px-12 py-12 text-center rounded-lg shadow-sm space-y-8">
      {/* ⬆️ Scroll-to-Top Icon */}
      <button
        onClick={handleScrollToTop}
        className="absolute -top-8 right-1 w-10 h-10 rounded-full bg-purple-600 text-white flex items-center justify-center shadow-md hover:bg-purple-700 transition z-10"
        title="Scroll to Top"
      >
        <FaArrowUp />
      </button>

      {/* Header */}
      <div className="text-sm font-semibold text-gray-600 tracking-wide uppercase">
        Booz │ Allen │ Hamilton
      </div>

      {/* Title */}
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 leading-snug">
        Booz Allen Hamilton Unlocks Talent Retention and Productivity Through Upskilling
      </h2>

      {/* Stats */}
      <div className="flex flex-col md:flex-row justify-center gap-10 mt-6">
        <div className="text-center">
          <span className="text-4xl font-bold text-purple-600">93%</span>
          <p className="text-gray-600 mt-2">
            retention rate among participating employees
          </p>
        </div>
        <div className="text-center">
          <span className="text-4xl font-bold text-purple-600">65%</span>
          <p className="text-gray-600 mt-2">
            of learners noted a positive impact on their productivity
          </p>
        </div>
      </div>

      {/* Read Story Button */}
      <button className="mt-6 bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700 transition">
        Read full story →
      </button>

      {/* Carousel Controls */}
      <div className="flex items-center justify-center gap-4 mt-10">
        <button className="w-10 h-10 rounded-full border border-gray-300 hover:bg-gray-100 text-lg">
          ←
        </button>

        <div className="flex gap-2">
          <span className="w-3 h-3 rounded-full bg-purple-600"></span>
          <span className="w-3 h-3 rounded-full bg-gray-300"></span>
          <span className="w-3 h-3 rounded-full bg-gray-300"></span>
          <span className="w-3 h-3 rounded-full bg-gray-300"></span>
        </div>

        <button className="w-10 h-10 rounded-full border border-gray-300 hover:bg-gray-100 text-lg">
          →
        </button>
      </div>
    </div>
  );
};

export default Card7;
