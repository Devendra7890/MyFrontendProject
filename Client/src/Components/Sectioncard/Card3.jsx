import React from 'react';
import dev28 from '../../assets/asset/c28.png';
import dev29 from '../../assets/asset/c29.png';
import dev30 from '../../assets/asset/c30.png';
import dev31 from '../../assets/asset/c31.png';

const Card3 = () => {
  return (
    <div className="w-full flex justify-center px-4">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
        {/* Card 1 */}
        <div className="flex items-start gap-4 bg-white border border-blue-400 rounded-xl p-6 shadow-sm hover:shadow-md transition-all">
          <img src={dev28} alt="Hands-on" className="w-14 h-14 object-contain" />
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Hands-on training</h3>
            <p className="text-gray-600">
              Upskill effectively with AI-powered coding exercises, practice tests, and quizzes and study more solved iTown content. <br />
              <a href="#" className="text-blue-600 font-medium hover:underline">Explore courses →</a>
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="flex items-start gap-4 bg-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-all">
          <img src={dev29} alt="Certification prep" className="w-14 h-14 object-contain" />
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Certification prep</h3>
            <p className="text-gray-600">
              Prep for industry-recognized certifications by solving real-world challenges and earn badges along the way.
            </p>
            <a href="#" className="text-blue-600 font-medium hover:underline">Explore courses →</a>
          </div>
        </div>

        {/* Card 3 */}
        <div className="flex items-start gap-4 bg-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-all">
          <img src={dev30} alt="Insights" className="w-14 h-14 object-contain" />
          <div>
            <h3 className="text-lg font-semibold text-gray-800">
              Insights and analytics{' '}
              <span className="text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full ml-2">
                Enterprise Plan
              </span>
            </h3>
            <p className="text-gray-600">
              Fast-track goals with advanced insights plus a dedicated customer success team to help drive effective learning and are you ready.
            </p>
            <a href="#" className="text-blue-600 font-medium hover:underline">Find out more →</a>
          </div>
        </div>

        {/* Card 4 */}
        <div className="flex items-start gap-4 bg-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-all">
          <img src={dev31} alt="Custom content" className="w-14 h-14 object-contain" />
          <div>
            <h3 className="text-lg font-semibold text-gray-800">
              Customizable content{' '}
              <span className="text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full ml-2">
                Enterprise Plan
              </span>
            </h3>
            <p className="text-gray-600">
              Create tailored learning paths for team and organization goals and even host your own content and resources.
            </p>
            <a href="#" className="text-blue-600 font-medium hover:underline">Find out more →</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card3;
