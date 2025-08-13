
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Hero from '../Herosection/Hero';
import Login from '../Login/Login';
import SignUp from '../SignUp/SignUp';
import dev80 from '../../assets/asset/logo1.png';
import { GoSearch } from 'react-icons/go';
import { FaShoppingCart, FaGlobe, FaBars, FaTimes } from 'react-icons/fa';

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const username = localStorage.getItem('username');

  useState(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('teacherId');
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    setIsMobileMenuOpen(false);
    navigate('/');
  };

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-white py-3'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo and Explore */}
            <div className="flex items-center space-x-6">
              <img 
                className="h-10 w-auto transition-transform duration-300 hover:scale-105" 
                src={dev80} 
                alt="Logo" 
              />
              <button className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">
                Explore
              </button>
            </div>

            {/* Search Bar */}
            <div className="flex-1 mx-6 hidden md:block">
              <div className="relative max-w-xl">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <GoSearch className="text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search for anything..."
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
                />
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              <a href="#" className="text-sm font-medium text-gray-700 hover:text-blue-600 px-1 transition-colors duration-200">
                Plans & Pricing
              </a>
              <a href="#" className="text-sm font-medium text-gray-700 hover:text-blue-600 px-1 transition-colors duration-200">
                ThinkLoop Business
              </a>
              
              <button
                onClick={() => window.open('http://localhost:5174/', '_blank')}
                className="text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded transition-colors duration-200"
              >
                Teach On ThinkLoop
              </button>
              
              <div className="relative">
                <FaShoppingCart className="text-xl text-gray-700 hover:text-blue-600 cursor-pointer transition-colors duration-200" />
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">0</span>
              </div>

              {token ? (
                <div className="flex items-center space-x-4">
                  <span className="text-sm font-medium text-gray-700">Welcome, {username}</span>
                  <button
                    onClick={() => navigate('/dashboard')}
                    className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors duration-200"
                  >
                    Dashboard
                  </button>
                  <button
                    onClick={handleLogout}
                    className="text-sm font-medium text-gray-700 hover:text-red-600 transition-colors duration-200"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <button
                    className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors duration-200"
                    onClick={() => setShowLogin(true)}
                  >
                    Log in
                  </button>
                  <button
                    className="text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded transition-colors duration-200"
                    onClick={() => setShowSignUp(true)}
                  >
                    Sign up
                  </button>
                </div>
              )}

              <FaGlobe className="text-xl text-gray-700 hover:text-blue-600 cursor-pointer transition-colors duration-200" />
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100 focus:outline-none transition duration-150 ease-in-out"
              >
                {isMobileMenuOpen ? (
                  <FaTimes className="h-6 w-6" />
                ) : (
                  <FaBars className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="px-4 pt-2 pb-4 space-y-2 bg-white border-t border-gray-200">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <GoSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search for anything..."
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
              />
            </div>

            <a href="#" className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition duration-150 ease-in-out">
              Plans & Pricing
            </a>
            <a href="#" className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition duration-150 ease-in-out">
              ThinkLoop Business
            </a>
            <button
              onClick={() => window.open('http://localhost:5174/', '_blank')}
              className="w-full text-left px-3 py-2 text-sm font-medium text-blue-600 hover:bg-gray-50 rounded-md transition duration-150 ease-in-out"
            >
              Teach On ThinkLoop
            </button>
            <div className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition duration-150 ease-in-out">
                            <span>Cart (0)</span>
            </div>

            {token ? (
              <>
                <div className="px-3 py-2 text-sm font-medium text-gray-700">
                  Welcome, {username}
                </div>
                <button
                  onClick={() => {
                    navigate('/dashboard');
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 text-sm font-medium text-blue-600 hover:bg-gray-50 rounded-md transition duration-150 ease-in-out"
                >
                  Dashboard
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-3 py-2 text-sm font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50 rounded-md transition duration-150 ease-in-out"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  className="w-full text-left px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition duration-150 ease-in-out"
                  onClick={() => {
                    setShowLogin(true);
                    setIsMobileMenuOpen(false);
                  }}
                >
                  Log in
                </button>
                <button
                  className="w-full text-left px-3 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition duration-150 ease-in-out"
                  onClick={() => {
                    setShowSignUp(true);
                    setIsMobileMenuOpen(false);
                  }}
                >
                  Sign up
                </button>
              </>
            )}

            <div className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition duration-150 ease-in-out">
              <FaGlobe className="mr-2" />
              <span>Language</span>
            </div>
          </div>
        </div>
      </nav>

      <Hero />

      {showLogin && (
        <Login
          onClose={() => setShowLogin(false)}
          onSwitch={() => {
            setShowLogin(false);
            setShowSignUp(true);
          }}
        />
      )}

      {showSignUp && (
        <SignUp
          onClose={() => setShowSignUp(false)}
          onSwitch={() => {
            setShowSignUp(false);
            setShowLogin(true);
          }}
        />
      )}
    </>
  );
}

export default Navbar;
