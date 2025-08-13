import React, { useEffect, useState } from 'react';
import { FaCartShopping } from "react-icons/fa6";
import Swal from 'sweetalert2';
import axios from 'axios';
import './icon.css';

const CourseCardList = () => {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);

  useEffect(() => {
    fetch('http://localhost:4400/getallcourse')
      .then(res => res.json())
      .then(data => setCourses(data))
      .catch(err => console.error('Error fetching courses:', err));
  }, []);

  const openModal = (course) => {
    // ✅ ALLOW viewing course without login
    setSelectedCourse(course);
  };

  const closeModal = () => {
    setSelectedCourse(null);
  };

  const handleAddToCart = async (courseId) => {
    const studentId = localStorage.getItem('student_id');
    const token = localStorage.getItem('token');

    if (!token || !studentId) {
      Swal.fire({
        icon: 'info',
        title: 'Login Required',
        text: 'Please log in to add courses to your cart.',
        showCancelButton: true,
        confirmButtonText: 'Login',
        cancelButtonText: 'Cancel',
      }).then((result) => {
        if (result.isConfirmed) {
          window.location.href = 'http://localhost:5173';
        }
      });
      return;
    }

    try {
      const res = await axios.post('http://localhost:4400/api/student/add-to-cart', {
        student_id: studentId,
        course_id: courseId
      });

      if (res.data.message === 'Already in cart') {
        Swal.fire('Already in cart!', '', 'info');
      } else {
        Swal.fire({
          title: 'Added to cart!',
          text: 'You can view your cart to checkout later.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        });
      }
    } catch (err) {
      Swal.fire('Something went wrong!', '', 'error');
    }
  };

  const loadRazorpay = async (course) => {
    const token = localStorage.getItem('token');
    const studentId = localStorage.getItem('student_id');

    if (!token || !studentId) {
      Swal.fire({
        icon: 'info',
        title: 'Login Required',
        text: 'Please log in to buy this course.',
        showCancelButton: true,
        confirmButtonText: 'Login',
        cancelButtonText: 'Cancel',
      }).then((result) => {
        if (result.isConfirmed) {
          window.location.href = 'http://localhost:5173';
        }
      });
      return;
    }

    try {
      const checkRes = await axios.post('http://localhost:4400/api/student/check-enrollment', {
        student_id: studentId,
        course_id: course.id
      });

      if (checkRes.data.enrolled) {
        Swal.fire({
          icon: 'info',
          title: 'Already Enrolled',
          text: 'You have already enrolled in this course.',
        });
        return;
      }
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Error checking enrollment',
        text: err?.response?.data?.message || 'Something went wrong!',
      });
      return;
    }

    const res = await fetch('http://localhost:4400/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: course.earnings }),
    });

    const data = await res.json();

    const options = {
      key: 'rzp_test_GygTLIhCiadwlN',
      amount: data.amount,
      currency: data.currency,
      name: course.title,
      description: 'Course Payment',
      order_id: data.id,
      handler: async function (response) {
        Swal.fire({
          title: 'Payment Successful!',
          text: `Payment ID: ${response.razorpay_payment_id}`,
          icon: 'success',
          confirmButtonText: 'OK'
        });

        try {
          const enrollRes = await axios.post('http://localhost:4400/api/student/enroll', {
            student_id: studentId,
            course_id: course.id,
            payment_id: response.razorpay_payment_id,
          });

          Swal.fire({
            title: 'Enrollment Complete',
            text: enrollRes.data.message || 'You can now access your course content.',
            icon: 'success',
          });
        } catch (error) {
          Swal.fire({
            icon: 'error',
            title: 'Enrollment Failed',
            text: error.response?.data?.details || 'Something went wrong!',
          });
        }
      },
      prefill: {
        name: "Devendra",
        email: "test@example.com",
        contact: "9999999999",
      },
      theme: {
        color: "#3399cc",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <>
      <div className="overflow-x-auto whitespace-nowrap p-4">
        <div className="flex gap-4">
          {courses.map((course, index) => (
            <div
              key={index}
              className="inline-block min-w-[250px] bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition text-left"
            >
              <img
                src={`http://localhost:4400/uploads/${course.image}`}
                alt={course.title}
                className="w-full h-[150px] object-cover rounded"
              />
              <h3 className="text-lg font-semibold text-gray-800 mt-2">{course.title}</h3>
              <p className="text-sm text-gray-500 italic">Instructor: {course.teacher_name}</p>
              <p className="text-sm text-gray-600">Price: ₹{course.earnings}</p>
              <p className="text-sm text-gray-600">Rating: ⭐ {course.rating}</p>

              <div className="flex justify-between mt-3">
                <button
                  onClick={() => openModal(course)}
                  className="bg-blue-600 text-white px-4 py-1 text-sm rounded hover:bg-blue-700"
                >
                  View
                </button>
                <button
                  onClick={() => loadRazorpay(course)}
                  className="bg-green-600 text-white px-4 py-1 text-sm rounded hover:bg-green-700"
                >
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedCourse && (
        <div className="fixed inset-0 z-50 overflow-y-auto p-6 text-left">
          <div className="flex items-center justify-center min-h-screen px-4 py-9">
            <div
              className="fixed inset-0 bg-opacity-10 backdrop-blur-xs transition-opacity"
              onClick={closeModal}
            ></div>

            <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full z-50 transform transition-all">
              <div className="p-6">
                <div className="flex justify-between items-center border-b pb-2">
                  <h3 className="text-xl font-semibold text-gray-900">{selectedCourse.title}</h3>
                  <button
                    onClick={closeModal}
                    className="text-gray-400 hover:text-gray-600 text-2xl"
                  >
                    ×
                  </button>
                </div>

                <div className="mt-4">
                  <img
                    src={`http://localhost:4400/uploads/${selectedCourse.image}`}
                    alt={selectedCourse.title}
                    className="w-full h-52 object-cover rounded mb-4"
                  />
                  <p className="text-gray-700 mb-2"><strong>Price:</strong> ₹{selectedCourse.earnings}</p>
                  <p className="text-gray-700 mb-2"><strong>Rating:</strong> ⭐ {selectedCourse.rating}</p>
                  <p className="text-gray-600 mb-2"><strong>Instructor:</strong> {selectedCourse.teacher_name}</p>
                  <p className="text-gray-600"><strong>Description:</strong> {selectedCourse.description}</p>
                </div>

                <div className="mt-6 flex flex-col gap-2">
                  <button
                    onClick={closeModal}
                    className="bg-gray-300 hover:bg-gray-400 text-black px-4 py-2 rounded"
                  >
                    Close
                  </button>

                  <button
                    onClick={() => handleAddToCart(selectedCourse.id)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded flex items-center justify-center gap-1"
                  >
                    <FaCartShopping /> Add to Cart
                  </button>

                  <button
                    onClick={() => loadRazorpay(selectedCourse)}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
                  >
                    Buy Now
                  </button>

                  <button
                    onClick={() => {
                      closeModal();
                      window.location.href = 'http://localhost:5175/dashboard';
                    }}
                    className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded"
                  >
                    Go to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CourseCardList;
