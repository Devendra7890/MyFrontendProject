import React from 'react';
import dev11 from '../../assets/asset/c11.jpg';
import dev12 from '../../assets/asset/c12.jpg';
import dev13 from '../../assets/asset/c13.jpg';
import dev14 from '../../assets/asset/c14.jpg';

const courses = [
  {
    img: dev11,
    title: 'The Complete AI Guide: Learn ChatGPT, Generative AI & More',
    authors: 'Julian Melanson, Benza Maman, Leap...',
    rating: '4.5 ⭐ (47,581)',
    price: { original: '₹2,019', discounted: '₹399' },
    tags: ['Bestseller'],
  },
  {
    img: dev12,
    title: 'The Complete AI-Powered Copywriting Course & Chat Gpt',
    authors: 'Ing. Tomas Moravek, Learn Digital',
    rating: '4.3 ⭐ (1,877)',
    price: { original: '₹3,299', discounted: '₹399' },
    tags: ['Premium', 'Bestseller'],
  },
  {
    img: dev13,
    title: 'ChatGpt, Deepseek, Grok and 30+ More AI Marketing Assistance',
    authors: 'Anton Voronuik Support',
    rating: '4.5 ⭐ (579)',
    price: { original: '₹939', discounted: '₹469' },
    tags: ['Premium', 'Bestseller'],
  },
  {
    img: dev14,
    title: 'Upgrade Your Social Media Presence With ChatGpt',
    authors: 'Anton Voronuik Support',
    rating: '4.5 ⭐ (47,581)',
    price: { original: '₹829', discounted: '₹409' },
    tags: ['Premium'],
  },
];

const Card1 = () => {
  return (
    <div className="py-10 px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-screen-xl mx-auto">
      {courses.map((course, index) => (
        <div
          key={index}
          className="bg-white border rounded-lg shadow hover:shadow-md transition-all overflow-hidden"
        >
          <img src={course.img} alt={course.title} className="w-full h-40 object-cover" />
          <div className="p-4">
            <h3 className="text-sm font-semibold text-gray-900">{course.title}</h3>
            <p className="text-xs text-gray-500">{course.authors}</p>
            <p className="text-sm text-yellow-600 font-medium">{course.rating}</p>
            <p className="text-sm font-semibold text-green-700">
              {course.price.discounted}{' '}
              <span className="line-through text-gray-400 ml-2">{course.price.original}</span>
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {course.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className={`text-xs px-2 py-1 rounded ${
                    tag === 'Bestseller'
                      ? 'bg-yellow-300 text-black'
                      : 'bg-purple-600 text-white'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Card1;
