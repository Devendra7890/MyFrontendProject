import React from 'react';
import Card1 from './Card1';

function Textcard2() {
  const categories = [
    { href: '/data-science', label: 'Data Science' },
    { href: '/it-certifications', label: 'IT Certifications' },
    { href: '/leadership', label: 'Leadership' },
    { href: '/web-development', label: 'Web Development' },
    { href: '/communication', label: 'Communication' },
    { href: '/business-analytics', label: 'Business Analytics & Intelligence' },
  ];

  const stats = [
    ['ChatGPT', '4M+ learners'],
    ['Data Science', '7M+ learners'],
    ['Python', '48.8M+ learners'],
    ['Machine Learning', '8M+ learners'],
    ['Deep Learning', '2M+ learners'],
    ['Artificial Intelligence (AI)', '4M+ learners'],
    ['Statistics', '1M+ learners'],
    ['Natural Language Processing (NLP)', '827,400+ learners'],
  ];

  return (
    <div className="px-4 py-10 bg-white text-gray-800">
      <section className="text-center max-w-3xl mx-auto mb-6">
        <h5 className="text-2xl font-bold">All the skills you need in one place</h5>
        <p className="text-gray-600 mt-2 text-sm sm:text-base">
          From critical skills to technical topics, Udemy supports your professional development.
        </p>
      </section>

      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {categories.map((cat, idx) => (
          <a
            key={idx}
            href={cat.href}
            className="bg-blue-100 hover:bg-blue-200 text-blue-800 text-sm font-medium px-4 py-2 rounded-full transition duration-200"
          >
            {cat.label}
          </a>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-10 text-center">
        {stats.map(([label, value], idx) => (
          <div key={idx} className="bg-gray-50 p-4 rounded-lg shadow-sm hover:shadow-md">
            <span className="block text-sm font-semibold text-gray-700">{label}</span>
            <span className="block text-xs text-gray-500">{value}</span>
          </div>
        ))}
      </div>

      <Card1 />
    </div>
  );
}

export default Textcard2;


