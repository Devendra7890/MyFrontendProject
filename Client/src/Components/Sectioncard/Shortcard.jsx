import React from 'react';
import dev6 from '../../assets/asset/development.webp';
import dev7 from '../../assets/asset/technology.webp';
import dev8 from '../../assets/asset/business.webp';
import dev9 from '../../assets/asset/academics.webp';
import dev10 from '../../assets/asset/productivity.webp';
import dev11 from '../../assets/asset/design.webp';

const statsData = [
  { img: dev6, title: 'Development', learners: '10M learners' },
  { img: dev7, title: 'IT & S/W', learners: '8.2M learners' },
  { img: dev8, title: 'Business', learners: '5.5M learners' },
  { img: dev9, title: 'Teaching & Acad', learners: '3.5M learners' },
  { img: dev10, title: 'Office Product', learners: '3.3M learners' },
  { img: dev11, title: 'Design', learners: '2.8M learners' },
];

function StatsCard() {
  return (
    <div className="w-full px-4 py-10 bg-gray-50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-6">
        {statsData.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center bg-white shadow-md rounded-xl p-6 hover:shadow-xl transition duration-300"
          >
            <img src={item.img} alt={item.title} className="w-16 h-16 object-cover mb-3" />
            <h3 className="text-lg font-semibold text-gray-800 mb-1 text-center">{item.title}</h3>
            <p className="text-sm text-gray-600 text-center">{item.learners}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StatsCard;
