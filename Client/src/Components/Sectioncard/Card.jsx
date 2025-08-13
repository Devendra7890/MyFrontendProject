import React from 'react';
import dev3 from '../../assets/asset/cimg1.png';
import dev4 from '../../assets/asset/cimg2.png';
import dev5 from '../../assets/asset/cimg3.png';


function JobCard() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4 py-6">
      
      {/* Card 1 */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center gap-4 text-xl font-semibold mb-4">
          <img className="w-[80px] h-[80px] object-cover" src={dev3} alt="" />
          <span>Full Stack Web Developer</span>
        </div>
        <div className="text-gray-700 mb-3 text-sm">
          <span>$127,005 average salary (US)</span>
          <span className="mx-2">•</span>
          <span>16,500 open roles (US)</span>
        </div>
        <div className="text-gray-700 text-sm">
          <span className="font-bold text-gray-900">4.7</span>
          <span className="ml-1">44K ratings</span>
          <span className="mx-2">•</span>
          <span>87.6 total hours</span>
        </div>
      </div>

      {/* Card 2 */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center gap-4 text-xl font-semibold mb-4">
          <img className="w-[80px] h-[80px] object-cover" src={dev4} alt="" />
          <span>Digital Marketer</span>
        </div>
        <div className="text-gray-700 mb-2 text-sm">
          <span>$61,126 average salary (US)</span>
          <span className="mx-2">•</span>
          <span>36,600 open roles (US)</span>
        </div>
        <div className="text-gray-700 text-sm">
          <span className="font-bold text-gray-900">4.5</span>
          <span className="ml-1">3.3K ratings</span>
          <span className="mx-2">•</span>
          <span>28.4 total hours</span>
        </div>
      </div>

      {/* Card 3 */}
      <div className="bg-white rounded-xl shadow-lg p-7">
        <div className="flex items-center gap-4 text-xl font-semibold mb-4">
          <img className="w-[80px] h-[80px] object-cover" src={dev5} alt="" />
          <span>Data Scientist</span>
        </div>
        <div className="text-gray-700 mb-2 text-sm">
          <span>$126,629 average salary (US)</span>
          <span className="mx-2">•</span>
          <span>20,800 open roles (US)</span>
        </div>
        <div className="text-gray-700 text-sm">
          <span className="font-bold text-gray-900">4.6</span>
          <span className="ml-1">216K ratings</span>
          <span className="mx-2">•</span>
          <span>46.8 total hours</span>
        </div>
      </div>



    </div>
  );
}

export default JobCard;
