import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2'; // ✅ SweetAlert2 added

const SignUp = ({ onToggleForm, onClose, isModal }) => {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = async (e) => {
    if (isModal) e.preventDefault();
    try {
      const res = await axios.post('http://localhost:4400/signup', {
        email,
        username,
        password_hash: password,
      });

      if (res.data.message === 'Signup successful') {
        Swal.fire({
          title: 'Account Created!',
          text: 'Redirecting to login...',
          icon: 'success',
          timer: 2000,
          timerProgressBar: true,
          showConfirmButton: false
        });

        setTimeout(() => {
          if (isModal && onToggleForm) {
            onToggleForm(); // modal login switch
          } else {
            window.location.href = '/login'; // standalone signup page
          }
        }, 2000);

        if (isModal && onClose) onClose();
      } else {
        alert('Signup failed: ' + res.data.message);
      }
    } catch (error) {
      alert('Error creating account: ' + (error.response?.data?.message || 'User might already exist'));
      console.error('Signup error:', error);
    }
  };

  const FormCard = (
    <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Create Your Account</h2>
      <form onSubmit={handleSignup} className="space-y-5">
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
          required
        />
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
          required
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          Sign Up
        </button>
        <p className="text-sm text-center text-gray-600">
          Already have an account?{' '}
          {isModal ? (
            <span onClick={onToggleForm} className="text-blue-600 hover:underline cursor-pointer">Log in</span>
          ) : (
            <Link to="/login" className="text-blue-600 hover:underline">Log in</Link>
          )}
        </p>
      </form>
      {isModal && (
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-xl text-gray-500 hover:text-red-500"
        >
          &times;
        </button>
      )}
    </div>
  );

  return isModal ? (
    <div className="fixed inset-0 z-50 bg-white/ bg-opacity-40 backdrop-blur-sm flex items-center justify-center">
      <div className="relative">{FormCard}</div>
    </div>
  ) : (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      {FormCard}
    </div>
  );
};

export default SignUp;
