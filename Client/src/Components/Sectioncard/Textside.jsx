import React from 'react';
import Card3 from './Card3';
import dev32 from '../../assets/asset/c32.png';

function Textside() {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center gap-8 bg-white p-6 rounded-2xl shadow-md ">
      <div className="flex-1 space-y-4">
        <h5 className="text-2xl font-semibold text-gray-800  ">
         
        </h5>
        <Card3 />
      </div>

     
    </div>
  );
}

export default Textside;
