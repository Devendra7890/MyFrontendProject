import React from 'react';
import dev23 from '../../assets/asset/c21.jpg';
import dev24 from '../../assets/asset/c22.jpg';
import dev25 from '../../assets/asset/c23.jpg';
import dev26 from '../../assets/asset/c24.jpg';

const courses = [
  {
    img: dev23,
    title: 'Complete Data Science, Machine...',
    instructor: 'Krish Naik',
    rating: '4.5 ⭐ (12,624)',
    price: '₹399',
    oldPrice: '₹3,609',
    tags: ['Bestseller'],
  },
  {
    img: dev24,
    title: '100 Days of Code: The Complete Python Pro Bootcamp',
    instructor: 'Dr.Angela Yu, Developer and Lead',
    rating: '4.7 ⭐ (369,248)',
    price: '₹399',
    oldPrice: '₹3,279',
    tags: ['Premium', 'Bestseller'],
  },
  {
    img: dev25,
    title: 'Algorithm Trading & Quantitative Analysis Using...',
    instructor: 'Mayank Rasu',
    rating: '4.5 ⭐ (4,492)',
    price: '₹399',
    oldPrice: '₹3,629',
    tags: ['Premium', 'Bestseller'],
  },
  {
    img: dev26,
    title: 'The Complete Full-Stack Web Development Bootcamp',
    instructor: 'Dr.Angela Yu, Developer and Lead',
    rating: '4.7 ⭐ (437,078)',
    price: '₹399',
    oldPrice: '₹3,109',
    tags: ['Premium', 'Bestseller'],
  },
];

const Card2 = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 py-8">
      {courses.map((course, index) => (
        <div
          key={index}
          className="bg-white shadow-md border rounded-lg overflow-hidden hover:shadow-lg transition"
        >
          <img src={course.img} alt={course.title} className="w-full h-40 object-cover" />
          <div className="p-4 space-y-2">
            <h3 className="text-md font-semibold text-gray-900">{course.title}</h3>
            <p className="text-sm text-gray-600">{course.instructor}</p>
            <p className="text-sm text-yellow-600">{course.rating}</p>
            <p className="text-md font-bold">
              {course.price}{' '}
              <span className="line-through text-gray-500 text-sm">{course.oldPrice}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {course.tags.map((tag, i) => (
                <span
                  key={i}
                  className={`text-xs px-2 py-1 rounded-full ${
                    tag === 'Bestseller'
                      ? 'bg-teal-100 text-teal-700'
                      : 'bg-purple-100 text-purple-700'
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

export default Card2;
