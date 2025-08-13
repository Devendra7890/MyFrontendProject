import React from 'react'; // ct means cardtext main div

import Shortcard from './Shortcard';
import CourseCardList from './CourseCardList.';


function Textcard() {
  return (
    <div className="w-full bg-white py-12 px-4 sm:px-6 lg:px-8 text-center">
      <section>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          Ready to reimagine your career?
        </h1>
      </section>
      
      <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
        Get the skills and real-world experience employers want with Career Accelerators
      </p>
      
      <div className="flex flex-wrap justify-center gap-6 mb-8">
       
        {/* Add more <Card /> if needed */}
      </div>

      <button className="bg-blue-600 text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-blue-700 transition duration-300 mb-16">
        All Career Accelerators
      </button>

      <section>
        <h1 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-6">
          Learn from popular categories in India
        </h1>
      </section>
         <CourseCardList />
      <Shortcard />
    </div>
  );
}

export default Textcard;
