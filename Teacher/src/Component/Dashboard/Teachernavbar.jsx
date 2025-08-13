import React, { useState, useEffect, useRef } from 'react';
import { FiSearch, FiLogOut, FiMoon, FiSun } from 'react-icons/fi';
import { MdNotificationsActive } from 'react-icons/md';
import { ImProfile } from 'react-icons/im';
import { useNavigate } from 'react-router-dom';
import TeacherNotification from './TeacherNotification';

function Teachernavbar() {
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [username, setUsername] = useState('');
  const profileRef = useRef(null);
  const teacherId = localStorage.getItem("teacherId");

  useEffect(() => {
    const storedUsername = localStorage.getItem('username');
    setUsername(storedUsername || 'Instructor');

    const storedMode = localStorage.getItem('darkMode');
    if (storedMode === 'true') {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('darkMode', newMode);
    if (newMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfileModal(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogoutConfirm = () => {
    localStorage.clear();
    navigate('/');
    setShowLogoutModal(false);
    setShowProfileModal(false);
  };

  const handleChangePasswordClick = () => {
    setShowProfileModal(false);
    setShowChangePasswordModal(true);
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setShowChangePasswordModal(false);
  };

  return (
    <>
      <nav className="bg-white dark:bg-gray-900 border-b dark:border-gray-700 shadow-sm px-4 sm:px-8 py-3 flex items-center justify-between z-50 relative">
        {/* Left: Welcome Text */}
        <div className="text-lg sm:text-xl font-semibold text-gray-800 dark:text-white">
          Welcome, <span className="text-blue-600 dark:text-yellow-400">{username}</span>
        </div>

        {/* Center: Search */}
        <div className="relative flex-1 max-w-md mx-4 hidden sm:block">
          <div className="relative">
            <span className="absolute inset-y-0 left-3 flex items-center text-gray-400 dark:text-gray-300">
              <FiSearch size={18} />
            </span>
            <input
              type="text"
              placeholder="Search students, classes..."
              className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 shadow-sm bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>
        </div>

        {/* Right: Icons */}
        <div className="flex items-center gap-5">
          {/* Dark Mode Toggle */}
          
          <button
            onClick={toggleDarkMode}
            className="text-xl text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-yellow-400 transition"
          >
            {darkMode ? <FiSun /> : <FiMoon />}
          </button>
          

          {/* Notifications */}
          {teacherId && (
            <div className="relative">
              <TeacherNotification teacherId={teacherId} />
            </div>
          )}

          {/* Profile Icon + Dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setShowProfileModal(!showProfileModal)}
              className="text-gray-600 dark:text-gray-200 text-2xl hover:text-blue-600 dark:hover:text-yellow-400 transition-transform duration-200 hover:scale-110"
            >
              <ImProfile />
            </button>

            {showProfileModal && (
              <div className="absolute right-0 mt-2 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-lg shadow-lg w-48 p-3 z-50 animate-fade-in-up">
                <button
                  onClick={handleChangePasswordClick}
                  className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200"
                >
                  Change Password
                </button>
                <button
                  onClick={() => {
                    setShowProfileModal(false);
                    setShowLogoutModal(true);
                  }}
                  className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Logout Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-40">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl w-full max-w-sm animate-fade-in">
            <p className="text-center text-lg font-medium mb-4 text-gray-800 dark:text-gray-200">Are you sure you want to logout?</p>
            <div className="flex justify-center gap-4">
              <button onClick={handleLogoutConfirm} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
                Yes
              </button>
              <button onClick={() => setShowLogoutModal(false)} className="px-4 py-2 bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-100 rounded hover:bg-gray-400">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {showChangePasswordModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-40">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl w-full max-w-md animate-fade-in">
            <h2 className="text-xl font-semibold mb-4 text-center text-gray-900 dark:text-white">Change Password</h2>
            <form onSubmit={handlePasswordSubmit} className="space-y-3">
              <input type="password" placeholder="Old Password" className="w-full px-4 py-2 border rounded bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100" required />
              <input type="password" placeholder="New Password" className="w-full px-4 py-2 border rounded bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100" required />
              <input type="password" placeholder="Confirm Password" className="w-full px-4 py-2 border rounded bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100" required />
              <div className="flex justify-end gap-3">
                <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
                  Change
                </button>
                <button type="button" onClick={() => setShowChangePasswordModal(false)} className="px-4 py-2 bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-white rounded hover:bg-gray-400">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Teachernavbar;
