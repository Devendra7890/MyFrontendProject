import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Pdfupload from './Pdfupload';
import Videoupload from './Videoupload';
import { BsFillFileEarmarkPdfFill } from "react-icons/bs";
import { FaVideo } from "react-icons/fa";

const CoursesPage = ({ courses }) => {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [topics, setTopics] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const topicsPerPage = 5;

  const fetchSyllabus = async (courseId) => {
    setSelectedCourse(null);
    setTopics([]);
    setCurrentPage(1);

    try {
      const res = await fetch(`http://localhost:4400/syllabus/${courseId}`);
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      const matchedCourse = courses.find(course => course.id === courseId);

      const syllabusTopics = (data.syllabus || '').split('\n').map((line, index) => ({
        id: index + 1,
        topic: line.trim(),
        date: new Date().toISOString().split('T')[0]
      })).filter(item => item.topic);

      setSelectedCourse({ title: matchedCourse?.title || '', topics: syllabusTopics });
      setTopics(syllabusTopics);
    } catch (err) {
      console.error("Error fetching syllabus:", err);
    }
  };

  const indexOfLastTopic = currentPage * topicsPerPage;
  const indexOfFirstTopic = indexOfLastTopic - topicsPerPage;
  const currentTopics = topics.slice(indexOfFirstTopic, indexOfLastTopic);
  const totalTopicsPages = Math.ceil(topics.length / topicsPerPage);

  return (
    <div className="min-h-screen bg-white p-4 sm:p-6 lg:p-8">
      {/* Courses Container */}
      <div className="shadow-2xl rounded-2xl p-8 mb-16 bg-gradient-to-br from-gray-50 to-white">
  <h2 className="text-4xl font-bold text-gray-800 mb-10 text-center tracking-tight">
    Explore All Courses
  </h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
    {courses.map((course) => (
      <div
        key={course.id}
        onClick={() => fetchSyllabus(course.id)}
        className="group bg-white border border-gray-200 rounded-2xl p-5 shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out transform hover:-translate-y-2 hover:scale-[1.00] cursor-pointer relative overflow-hidden"
      >
        {/* Animated background blur circle */}
        <div className="absolute -top-8 -left-8 w-32 h-32 bg-gradient-to-tr from-indigo-400 via-blue-400 to-purple-400 opacity-10 blur-2xl rounded-full group-hover:scale-110 transition-transform duration-500 ease-out"></div>

        <h3 className="text-lg font-semibold text-gray-800 mb-2 z-10 relative">
          {course.title}
        </h3>
        <p className="text-sm text-gray-500 line-clamp-3 z-10 relative">
          {course.description}
        </p>
        <div className="mt-4 z-10 relative text-sm font-medium text-indigo-600 group-hover:underline">
          View Syllabus →
        </div>
      </div>
    ))}
  </div>
</div>


      {/* Animated Syllabus Table */}
     {selectedCourse && (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
    className="bg-white shadow-2xl rounded-2xl p-8 border border-gray-100"
  >
    <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center tracking-tight">
      Course Content | {selectedCourse.title}
    </h2>

    <div className="overflow-x-auto rounded-lg">
      <table className="min-w-full text-sm border border-gray-200 divide-y divide-gray-200 shadow-sm rounded-xl overflow-hidden">
        <thead className="bg-gray-50 text-xs text-gray-500 uppercase font-semibold tracking-wider">
          <tr>
            <th className="px-6 py-4 text-left border-r">S.No</th>
            <th className="px-6 py-4 text-left border-r">Topic</th>
            <th className="px-6 py-4 text-left border-r">Actions</th>
            <th className="px-6 py-4 text-left">Last Updated</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {currentTopics.map((item, index) => (
            <tr
              key={item.id}
              className="hover:bg-blue-50 transition-colors duration-200"
            >
              <td className="px-6 py-6 text-gray-800 font-medium">
                {indexOfFirstTopic + index + 1}
              </td>
              <td className="px-6 py-6 text-gray-700">{item.topic}</td>
              <td className="px-6 py-6">
                <div className="flex items-center space-x-3">
                  <div title="Upload PDF" className="tooltip">
                    <Pdfupload topicId={item.id} />
                  </div>
                  <div title="Upload Video" className="tooltip">
                    <Videoupload topics={[item]} />
                  </div>
                </div>
              </td>
              <td className="px-6 py-6 text-gray-500">{item.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* Pagination */}
    <div className="flex justify-center mt-8 space-x-2">
      {Array.from({ length: totalTopicsPages }, (_, i) => (
        <button
          key={i + 1}
          onClick={() => setCurrentPage(i + 1)}
          className={`w-10 h-10 flex items-center justify-center rounded-full border text-sm font-semibold transition-all duration-200 ${
            currentPage === i + 1
              ? 'bg-blue-600 text-white shadow-lg'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {i + 1}
        </button>
      ))}
    </div>
  </motion.div>
)}

    
    </div>
  );
};

export default CoursesPage;
