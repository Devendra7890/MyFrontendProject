import React from 'react';
import Card4 from './Card4';

function Textcard4() {
  return (
    <div className="w-full flex justify-center px-4 mt-10">
      <div className="w-full max-w-6xl text-center space-y-4">
        <h5 className="text-2xl md:text-3xl font-semibold text-gray-800">
          Accelerate growth — for you or your organization
        </h5>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Reach goals faster with one of our plans or programs. Try one free today or contact sales to learn more.
        </p>
        
        <Card4 />
      </div>
    </div>
  );
}

export default Textcard4;
