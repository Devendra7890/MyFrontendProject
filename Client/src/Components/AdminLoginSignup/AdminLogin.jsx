import React, { useState } from 'react';

const AdminLogin = ({ onClose, onToggleForm }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:4400/api/admin-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password_hash: password }),
      });

      const data = await res.json();

      if (data.Status === 'Success') {
        localStorage.setItem('admin_token', data.token);
        localStorage.setItem('admin_id', data.admin_id);
        localStorage.setItem('admin_name', data.username);
        window.location.href = 'http://localhost:5176/dashboard';
      } else {
        alert(data.Message || 'Login failed');
      }
    } catch (err) {
      console.error(err);
      alert('Server error');
    }
  };

  return (
    <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md relative border-t-4 border-blue-500 transform transition-all duration-300 hover:shadow-xl">
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-2xl text-gray-500 hover:text-gray-700 transition-colors"
        >
          &times;
        </button>
        <div className="text-center mb-6">
          <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
            Admin Login
          </h2>
          <p className="text-gray-600">Access your admin dashboard</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
          <button 
            type="submit" 
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Login
          </button>
        </form>
        <p className="text-sm text-center mt-6 text-gray-600">
          New admin?{' '}
          <span 
            onClick={onToggleForm} 
            className="text-blue-600 font-medium cursor-pointer hover:text-blue-800 transition-colors underline"
          >
            Register here
          </span>
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
