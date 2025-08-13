import React, { useEffect, useState } from 'react';
import { FaEdit } from "react-icons/fa";

const DashboardContent = ({ courses, setCourses }) => {
  const [teacherId, setTeacherId] = useState();
  const [Earnings, setEarnings] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [editSyllabus, setEditSyllabus] = useState({
    title: '',
    description: '',
    syllabus: ''
  });

  const [newCourse, setNewCourse] = useState({
    title: '',
    description: '',
    stucount: '',
    earnings: '',
    rating: '',
    image: null,
    syllabusTitle: '',
    syllabusContent: ''
  });

  useEffect(() => {
    const id = localStorage.getItem('teacherId');
    if (id) setTeacherId(id);
  }, []);

  useEffect(() => {
    if (teacherId) {
      fetchCourses(teacherId);
      fetchEarnings();
    }
  }, [teacherId]);

  const fetchCourses = async (teacherId) => {
    try {
      const response = await fetch(`http://localhost:4400/getteacherCourse/${teacherId}`);
      const data = await response.json();
      setCourses(data);
    } catch (err) {
      console.error('Error fetching courses:', err);
    }
  };

  const fetchEarnings = async () => {
    try {
      const response = await fetch('http://localhost:4400/getEarnings');
      const data = await response.json();
      const avg = parseFloat(data.avg_earnings);
      setEarnings(!isNaN(avg) ? avg.toFixed(2) : 0);
    } catch (err) {
      console.error('Error fetching earnings:', err);
    }
  };

  const handleAddCourse = async () => {
    const formData = new FormData();
    formData.append('title', newCourse.title);
    formData.append('description', newCourse.description);
    formData.append('stucount', newCourse.stucount);
    formData.append('earnings', newCourse.earnings);
    formData.append('rating', newCourse.rating);
    formData.append('teacher_id', teacherId);
    if (newCourse.image) formData.append('image', newCourse.image);
    formData.append('syllabusTitle', newCourse.syllabusTitle);
    formData.append('syllabusContent', newCourse.syllabusContent);

    try {
      await fetch('http://localhost:4400/teacheraddCourse', {
        method: 'POST',
        body: formData,
      });
      setNewCourse({
        title: '',
        description: '',
        stucount: '',
        earnings: '',
        rating: '',
        image: null,
        syllabusTitle: '',
        syllabusContent: ''
      });
      setShowModal(false);
      fetchCourses(teacherId);
    } catch (err) {
      console.error('Error adding course:', err);
    }
  };

  const openEditModal = async (courseId) => {
    setSelectedCourseId(courseId);
    setEditModal(true);
    try {
      const res = await fetch(`http://localhost:4400/syllabus/${courseId}`);
      const data = await res.json();
      setEditSyllabus({
        title: data.title || '',
        description: data.description || '',
        syllabus: data.syllabus || ''
      });
    } catch (err) {
      console.error('Failed to load syllabus:', err);
    }
  };

  const handleUpdateSyllabus = async () => {
    try {
      const res = await fetch(`http://localhost:4400/updatesyllabus/${selectedCourseId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(editSyllabus)
      });

      const result = await res.json();
      if (res.ok) {
        alert('Syllabus updated successfully');
        setEditModal(false);
        fetchCourses(teacherId);
      } else {
        alert(result.error || 'Failed to update syllabus');
      }
    } catch (err) {
      console.error('Error updating syllabus:', err);
    }
  };

  const totalCourses = courses.length;
  const totalStudents = courses.reduce((sum, course) => sum + (parseInt(course.stucount) || 0), 0);
  const ratedCourses = courses.filter(course => typeof course.rating === 'number');
  const Rating = ratedCourses.length
    ? (ratedCourses.reduce((sum, course) => sum + course.rating, 0) / ratedCourses.length).toFixed(1)
    : '4';

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 text-center border border-gray-100">
          <p className="text-sm font-medium text-gray-500 mb-2">Total Courses</p>
          <p className="text-3xl font-bold text-blue-600">{totalCourses}</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 text-center border border-gray-100">
          <p className="text-sm font-medium text-gray-500 mb-2">Total Students</p>
          <p className="text-3xl font-bold text-purple-600">{totalStudents}</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 text-center border border-gray-100">
          <p className="text-sm font-medium text-gray-500 mb-2">Monthly Earnings</p>
          <p className="text-3xl font-bold text-green-600">₹{Earnings}</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 text-center border border-gray-100">
          <p className="text-sm font-medium text-gray-500 mb-2">Rating</p>
          <p className="text-3xl font-bold text-amber-500">{Rating}<span className="text-lg text-gray-400">/5</span></p>
        </div>
      </div>

      {/* My Courses Section with Fixed Create Course Button */}
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">My Courses</h2>
        <button
          onClick={() => setShowModal(true)}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 text-black px-6 py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2 font-semibold"
          style={{ minWidth: '200px' }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Create Course
        </button>
      </div>

      {/* Course Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map(course => (
          <div
            key={course.id}
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-100"
          >
            {course.image && (
              <div className="relative overflow-hidden h-48">
                <img
                  src={`http://localhost:4400/uploads/${course.image}`}
                  alt="Course"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>
            )}
            <div className="p-5">
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-bold text-gray-800 mb-2">{course.title}</h3>
                <button
                  onClick={() => openEditModal(course.id)}
                  className="text-blue-600 hover:text-blue-800 transition-colors"
                  aria-label="Edit syllabus"
                >
                  <FaEdit className="text-lg" />
                </button>
              </div>
              <p className="text-sm text-gray-500 mb-3">{course.stucount} Students</p>
              <p className="text-sm text-gray-600 line-clamp-2 mb-4">{course.description}</p>
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="ml-1 text-gray-700 font-medium">{course.rating || "4.0"}</span>
                </div>
                <span className="font-bold text-green-600">₹{course.earnings || 0}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Course Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowModal(false);
          }}
        >
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md mx-4 overflow-hidden border border-gray-100">
            {/* Modal Header */}
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <h2 className="text-lg font-semibold text-gray-800">Create New Course</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-500 transition-colors"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto" style={{ maxHeight: '70vh' }}>
              <div className="space-y-4">
                {/* Course Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Course Name</label>
                  <input
                    type="text"
                    placeholder="Enter course name"
                    value={newCourse.title}
                    onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  />
                </div>

                {/* Student Count & Price */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Student Count</label>
                    <input
                      type="number"
                      placeholder="0"
                      value={newCourse.stucount}
                      onChange={(e) => setNewCourse({ ...newCourse, stucount: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
                    <input
                      type="number"
                      placeholder="0"
                      value={newCourse.earnings}
                      onChange={(e) => setNewCourse({ ...newCourse, earnings: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    />
                  </div>
                </div>

                {/* Rating */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                  <input
                    type="number"
                    placeholder="4.0"
                    value={newCourse.rating}
                    onChange={(e) => setNewCourse({ ...newCourse, rating: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    placeholder="Course description"
                    value={newCourse.description}
                    onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    rows={3}
                  />
                </div>

                {/* Course Image */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Course Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setNewCourse({ ...newCourse, image: e.target.files[0] })}
                    className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-medium file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
                  />
                </div>

                {/* Syllabus Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Syllabus Title</label>
                  <input
                    type="text"
                    placeholder="Syllabus title"
                    value={newCourse.syllabusTitle}
                    onChange={(e) => setNewCourse({ ...newCourse, syllabusTitle: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  />
                </div>

                {/* Syllabus Content */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Syllabus Content</label>
                  <textarea
                    placeholder="Detailed syllabus content"
                    value={newCourse.syllabusContent}
                    onChange={(e) => setNewCourse({ ...newCourse, syllabusContent: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    rows={4}
                  />
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Cancel
              </button>
              <button
                onClick={handleAddCourse}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Add Course
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Edit Syllabus Modal */}
      {editModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditModal(false);
          }}
        >
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl animate-fade-in-up p-6 border border-gray-200 relative overflow-y-auto" style={{ maxHeight: '90vh' }}>
            <button
              onClick={() => setEditModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-red-500 text-2xl transition"
            >
              &times;
            </button>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
            <h3 className="text-2xl font-bold text-center text-gray-800 mb-6">Edit Syllabus</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  name="title"
                  placeholder="Syllabus Title"
                  value={editSyllabus.title}
                  onChange={(e) => setEditSyllabus({ ...editSyllabus, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  name="description"
                  placeholder="Description"
                  value={editSyllabus.description}
                  onChange={(e) => setEditSyllabus({ ...editSyllabus, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  rows={3}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Syllabus Content</label>
                <textarea
                  name="syllabus"
                  placeholder="Detailed syllabus content"
                  value={editSyllabus.syllabus}
                  onChange={(e) => setEditSyllabus({ ...editSyllabus, syllabus: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  rows={6}
                />
              </div>
            </div>
            <div className="flex justify-end gap-4 mt-6 sticky bottom-0 bg-white py-4 border-t border-gray-200">
              <button
                onClick={() => setEditModal(false)}
                className="px-6 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateSyllabus}
                className="px-6 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-800 text-black hover:from-blue-800 hover:to-teal-700 transition shadow-md font-medium"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardContent;