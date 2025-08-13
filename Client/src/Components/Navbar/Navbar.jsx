import React, { useState, useEffect, useRef } from 'react';
import dev from '../../assets/asset/logo1.png';
import { GoSearch } from "react-icons/go";
import { FaShoppingCart, FaGlobe, FaBars, FaTimes, FaUserCircle } from 'react-icons/fa';
import Login from '../StudentLoginSignUp/Login';
import SignUp from '../StudentLoginSignUp/SingUp';
import Swal from 'sweetalert2';
import AdminLogin from '../AdminLoginSignup/AdminLogin';
import AdminSignUp from '../AdminLoginSignup/AdminSignUp';

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isLoginForm, setIsLoginForm] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(() => !!localStorage.getItem("student_name"));
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef(null);

  const [showAdminModal, setShowAdminModal] = useState(false);
  const [isAdminLogin, setIsAdminLogin] = useState(true);

  const toggleAuthForm = () => setIsLoginForm(!isLoginForm);
  const closeModal = () => setShowAuthModal(false);

  const openAdminLogin = () => { setShowAdminModal(true); setIsAdminLogin(true); };
  const openAdminSignUp = () => { setShowAdminModal(true); setIsAdminLogin(false); };
  const closeAdminModal = () => setShowAdminModal(false);

  const handleTeachClick = () => {
    window.location.href = 'http://localhost:5175';
  };

  const handleLogout = () => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'You will be logged out.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Logout',
      cancelButtonText: 'Cancel',
      background: '#1f2937',
      color: '#fff',
      confirmButtonColor: '#3b82f6',
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.clear();
        window.location.reload();
      }
    });
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowProfileModal(false);
      }
    };
    if (showProfileModal) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showProfileModal]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const studentName = localStorage.getItem("student_name") || 'S';
  const studentImage = localStorage.getItem("student_image");

  return (
    <>
      <header className={`w-full fixed top-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-xl py-1' : 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm py-3'}`}>
        <div className="max-w-screen-xl mx-auto flex items-center justify-between px-4 md:px-8">
          <div className="flex items-center gap-x-4 shrink-0">
            <img src={dev} alt="Logo" className="h-10 w-auto transition-transform duration-300 hover:scale-105" />
            <button className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline hover:text-blue-700 dark:hover:text-blue-300 transition-colors">
              Explore
            </button>
          </div>

          <div className="hidden md:flex items-center bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-lg flex-1 mx-6 transition-all duration-300 focus-within:ring-2 focus-within:ring-blue-500/30 focus-within:bg-white dark:focus-within:bg-gray-700">
            <GoSearch className="text-gray-500 dark:text-gray-400 mr-2 text-lg" />
            <input
              type="text"
              placeholder="Search for anything..."
              className="bg-transparent outline-none text-sm w-full text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            />
          </div>

          <nav className="hidden lg:flex items-center gap-x-6 text-sm whitespace-nowrap">
            <a href="#" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors relative group">
              Plans & Pricing
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 dark:bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors relative group">
              ThinkLoop Business
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 dark:bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <button 
              onClick={handleTeachClick} 
              className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors relative group"
            >
              <a href="http://localhost:5174/">
              Teach on ThinkLoop</a>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 dark:bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
            </button>
            <a 
              href="#" 
              className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors relative group"
            >
              <a href="http://localhost:5175/">
              Learn on Thinkloop</a>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 dark:bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <div className="relative">
              <FaShoppingCart className="text-xl text-gray-600 dark:text-gray-300 cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-colors" />
              <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">0</span>
            </div>

            {isLoggedIn ? (
              <div className="relative" ref={dropdownRef}>
                <div
                  onClick={() => setShowProfileModal(!showProfileModal)}
                  className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white flex items-center justify-center cursor-pointer overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105"
                >
                  {studentImage ? (
                    <img src={studentImage} alt="profile" className="w-full h-full object-cover rounded-full" />
                  ) : (
                    <span className="font-medium">{studentName.charAt(0).toUpperCase()}</span>
                  )}
                </div>
                {showProfileModal && (
                  <div className="absolute right-0 mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl z-50 w-56 overflow-hidden">
                    <div className="p-4 border-b border-gray-100 dark:border-gray-700">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">Hello, {studentName}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Welcome back!</p>
                    </div>
                    <a
                      href="http://localhost:5175/dashboard"
                      className="block px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    >
                      Manage Your Dashboard
                    </a>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-3 text-sm text-red-500 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border-t border-gray-100 dark:border-gray-700"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <button
                  className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-5 py-2 rounded-lg hover:from-blue-700 hover:to-blue-600 transition-all duration-300 shadow-md hover:shadow-lg active:scale-95"
                  onClick={() => { setShowAuthModal(true); setIsLoginForm(true); }}
                >
                  Log in
                </button>
                <button
                  className="border border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400 px-5 py-2 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-800/50 transition-all duration-300 shadow-sm hover:shadow-md active:scale-95"
                  onClick={() => { setShowAuthModal(true); setIsLoginForm(false); }}
                >
                  Sign Up
                </button>
              </>
            )}
            <FaUserCircle
              onClick={openAdminLogin}
              className="text-3xl text-gray-600 dark:text-gray-300 cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              title="Admin login / sign‑up"
            />
            <div className="relative group">
              <FaGlobe className="text-xl text-gray-600 dark:text-gray-300 cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-colors" />
              <div className="absolute right-0 mt-2 hidden group-hover:block w-32 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md shadow-md z-10 overflow-hidden">
                <a href="#" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">English</a>
                <a href="#" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">Español</a>
              </div>
            </div>
          </nav>

          <button
            className="lg:hidden text-2xl text-gray-600 dark:text-gray-300 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <FaTimes className="text-red-500" /> : <FaBars />}
          </button>
        </div>

        <div className={`lg:hidden bg-white dark:bg-gray-900 shadow-lg transition-all duration-500 ease-in-out overflow-hidden ${isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="px-5 py-4 space-y-4">
            <div className="flex items-center bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-lg">
              <GoSearch className="text-gray-500 dark:text-gray-400 mr-2" />
              <input
                type="text"
                placeholder="Search for anything..."
                className="bg-transparent outline-none text-sm w-full text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
              />
            </div>
            
            <a href="#" className="block px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">Plans & Pricing</a>
            <a href="#" className="block px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">ThinkLoop Business</a>
            <button onClick={handleTeachClick} className="w-full text-left px-4 py-3 text-blue-600 dark:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
              Teach on ThinkLoop
            </button>
            <a href="http://localhost:5174/" className="block px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
              Learn on Thinkloop
            </a>
            <div className="flex items-center px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
              <FaShoppingCart className="mr-3" />
              <span>Cart (0)</span>
            </div>
            <div className="flex items-center px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
              <FaGlobe className="mr-3" />
              <span>Language</span>
            </div>
            <div
              onClick={() => { openAdminLogin(); setIsMobileMenuOpen(false); }}
              className="flex items-center px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              <FaUserCircle className="mr-3 text-xl" />
              <span>Admin</span>
            </div>
          </div>
        </div>
      </header>

      {showAuthModal && (
        isLoginForm ? (
          <Login onToggleForm={toggleAuthForm} onClose={closeModal} isModal={true} />
        ) : (
          <SignUp onToggleForm={toggleAuthForm} onClose={closeModal} isModal={true} />
        )
      )}
{showAdminModal && (
  isAdminLogin ? (
    <AdminLogin onClose={closeAdminModal} onToggleForm={openAdminSignUp} />
  ) : (
    <AdminSignUp onClose={closeAdminModal} onToggleForm={openAdminLogin} />
  )
)}

    </>
  );
}

export default Navbar;
