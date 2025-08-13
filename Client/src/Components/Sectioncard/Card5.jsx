import React from 'react';

const testimonials = [
  {
    text: 'Because of this course I was able to clear my two interviews.. Thanks for making such wonderful content.',
    name: 'Diksha S',
    avatar: 'DS',
    course: 'Business Intelligence (BI) →',
    link: '#',
  },
  {
    text: 'This has helped me so much in my career...I joined as a frontend engineer and eventually transitioned to full stack engineer with the help of this course.',
    name: 'Chethan B',
    avatar: 'CB',
    course: 'View this Go(golang).course →',
    link: '#',
  },
  {
    text: 'Today, I am a software developer, and I credit a significant part of my success to the solid foundation laid by this course',
    name: 'Batchu K',
    avatar: 'BK',
    course: 'View This java course →',
    link: '#',
  },
 
];

const Card5 = () => {
  return (
    <div className="flex flex-wrap justify-center gap-6">
      {testimonials.map((item, index) => (
        <div
          key={index}
          className="bg-white shadow-md rounded-xl p-6 w-full sm:w-[300px] md:w-[340px] lg:w-[360px] text-left relative"
        >
          <p className="text-4xl text-blue-400 absolute top-2 left-4">“</p>
          <p className="text-gray-700 mt-6 mb-6 text-sm leading-relaxed">{item.text}</p>
          <div className="flex items-center gap-3 mt-4">
            <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
              {item.avatar}
            </div>
            <div>
              <p className="text-gray-800 font-semibold">{item.name}</p>
              <a
                href={item.link}
                className="text-sm text-blue-600 hover:underline"
              >
                {item.course}
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Card5;
