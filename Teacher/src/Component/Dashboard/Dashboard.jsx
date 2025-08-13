import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Teachernavbar from "./Teachernavbar";
import { FiHome, FiBook, FiUser, FiSettings } from 'react-icons/fi';
import { BsTools } from "react-icons/bs";
import { DiJqueryUiLogo } from "react-icons/di";

import CoursesPage from "./Course";
import Profile from "./Profile";
import DashboardContent from "./DashboardContent";
import Settings from "./Settings";




import './style.css';

const Dashboard = () => {
  const [teacherId, setTeacherId] = useState();
  const [courses, setCourses] = useState([]);
  const [view, setView] = useState('Dashboard');

  const location = useLocation();
  const username = location.state?.username;

  useEffect(() => {
    const teacher = localStorage.getItem('teacherId');
    if (teacher) {
      setTeacherId(teacher);
    }
  }, []);

  useEffect(() => {
    if (teacherId) {
      fetchCourses(teacherId);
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

  const menuItems = [
    { key: 'dashboard', icon: <FiHome />, label: 'Dashboard', onClick: () => setView('Dashboard') },
    { key: 'courses', icon: <FiBook />, label: 'Courses', onClick: () => setView('Courses') },
    { key: 'profile', icon: <FiUser />, label: 'Profile', onClick: () => setView('Profile') },
    { key: 'settings', icon: <FiSettings />, label: 'Settings', onClick: () => setView('Settings') },
  ];

  return (
    <>
      <div className="w-full">
        <Teachernavbar name={username} />
      </div>

      <div className="flex flex-col lg:flex-row h-screen overflow-hidden">
        {/* Sidebar */}
        <div className="w-full lg:w-1/5 bg-gray-100 shadow-md p-4">
          <div className="text-xl font-bold mb-6 text-grey-100">ThinkLoop</div>
          <ul className="space-y-2">
            {menuItems.map(item => (
              <li
                key={item.key}
                onClick={item.onClick}
                className={`flex items-center gap-2 px-4 py-2 rounded cursor-pointer hover:bg-purple-100 transition ${
                  view === item.label ? 'bg-grey-100 ' : 'text-gray-700'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Content */}
        <div className="w-full lg:w-4/5 h-full overflow-x-auto p-4 bg-gray-50">
          {view === 'Dashboard' && <DashboardContent courses={courses} />}
          {view === 'Courses' && <CoursesPage courses={courses} teacherId={teacherId} />}
          {view === 'Profile' && <Profile />}
          {view === 'Settings' && <Settings />}
        </div>
      </div>
    </>
  );
};

export default Dashboard;

