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
import Tools from "./Tools";
import QA from "./QA";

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
    { key: 'Tools', icon: <BsTools />, label: 'Tools', onClick: () => setView('Tools') },
    { key: 'profile', icon: <FiUser />, label: 'Profile', onClick: () => setView('Profile') },
    { key: 'QA', icon: <DiJqueryUiLogo />, label: 'QA', onClick: () => setView('QA') },
    { key: 'settings', icon: <FiSettings />, label: 'Settings', onClick: () => setView('Settings') },
  ];

  return (
    <>
      <div className="w-full">
        <Teachernavbar name={username} />
      </div>

      <div className="flex h-[calc(100vh-64px)]">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200 shadow-md p-4">
          <div className="text-2xl font-extrabold text-gray-800 mb-6 tracking-tight">ThinkLoop</div>
          <ul className="space-y-2">
            {menuItems.map(item => (
              <li
                key={item.key}
                onClick={item.onClick}
                className={`
                  flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer transition
                  ${view === item.label
                    ? 'bg-indigo-100 text-indigo-700 shadow-sm'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'}
                `}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="text-sm font-medium">{item.label}</span>
              </li>
            ))}
          </ul>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
          {view === 'Dashboard' && <DashboardContent courses={courses} />}
          {view === 'Courses' && <CoursesPage courses={courses} teacherId={teacherId} />}
          {view === 'Tools' && <Tools />}
          {view === 'QA' && <QA />}
          {view === 'Profile' && <Profile />}
          {view === 'Settings' && <Settings />}
        </main>
      </div>
    </>
  );
};

export default Dashboard;
