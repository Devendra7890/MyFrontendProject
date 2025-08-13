
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../../../src/firebaseConfig";

const Login = ({ onToggleForm, onClose, isModal }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isGoogleLogin, setIsGoogleLogin] = useState(false); // ✅ NEW

  const handleLogin = async (e) => {
    if (isModal) e.preventDefault();
    try {
      const res = await axios.post('http://localhost:4400/login', {
        email,
        password_hash: password
      });

      if (res.data.Status === 'Success') {
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('student_id', res.data.student_id);
        localStorage.setItem('student_name', res.data.username);

        Swal.fire({
          title: 'Login Successful!',
          text: 'Redirecting to dashboard...',
          icon: 'success',
          timer: 2000,
          timerProgressBar: true,
          showConfirmButton: false
        });

        setTimeout(() => {
          window.location.href = 'http://localhost:5173';
        }, 2000);

        if (isModal && onClose) onClose();
      } else {
        alert('Login failed.');
      }
    } catch (error) {
      alert('Invalid credentials or server error.');
      console.error(error);
    }
  };

  // ✅ Google Login Handler
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      const res = await axios.post('http://localhost:4400/google-login', {
        email: user.email,
        username: user.displayName,
      });

      if (res.data.Status === 'Success') {
        localStorage.setItem('student_name', res.data.username);
        localStorage.setItem('student_id', res.data.student_id);
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('student_email', user.email);
        localStorage.setItem('student_image', user.photoURL);

        setIsGoogleLogin(true); // ✅ Enable Google Login UI mode

        Swal.fire({
          title: 'Login Successful!',
          text: 'Redirecting to dashboard...',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false,
        });

        setTimeout(() => {
          window.location.href = 'http://localhost:5173';
        }, 2000);
      }
    } catch (error) {
      console.error("Google login failed:", error);
      alert("Google Sign-in failed.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/0 bg-opacity-40 backdrop-blur-xs px-4">
      <div className="relative w-full max-w-md bg-white/100 backdrop-blur-xl rounded-xl shadow-xl p-6 md:p-8 border border-gray-200">
        {isModal && (
          <button
            className="absolute top-3 right-4 text-2xl text-gray-500 hover:text-gray-700"
            onClick={onClose}
          >
            &times;
          </button>
        )}
        <h2 className="text-2xl font-bold text-center text-blue-700">Login</h2>
        {!isModal && <p className="text-sm text-gray-600 text-center mb-5">to get started</p>}

        <form onSubmit={handleLogin} className="space-y-4 mt-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            autoComplete="email"
            required
            disabled={isGoogleLogin} // ✅ Disable on Google login
          />

          {/* ✅ Hide password input for Google login */}
          {!isGoogleLogin && (
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              autoComplete="current-password"
              required
            />
          )}

          {!isGoogleLogin && !isModal && (
            <div className="text-right text-sm text-blue-600 hover:underline cursor-pointer">
              Forgot Password?
            </div>
          )}

          {/* ✅ Hide Continue button on Google login */}
          {!isGoogleLogin && (
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-semibold transition"
            >
              Continue
            </button>
          )}

          {/* ✅ Google Login Button */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 font-semibold transition"
          >
            Sign in with Google
          </button>

          <p className="text-center text-sm text-gray-600">
            New User?{' '}
            {isModal ? (
              <span
                onClick={onToggleForm}
                className="text-blue-600 font-semibold cursor-pointer hover:underline"
              >
                Register
              </span>
            ) : (
              <Link to="/register" className="text-blue-600 font-semibold hover:underline">
                Register
              </Link>
            )}
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
