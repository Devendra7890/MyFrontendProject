import React, { useState } from 'react';
import Swal from 'sweetalert2';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';

const SignUp = ({ onClose, onSwitch }) => {
    const [formData, setFormData] = useState({
        email: '',
        username: '',
        password: '',
    });

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async () => {
        try {
            const res = await fetch('http://localhost:4400/userregister', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (data.Status === 200) {
                localStorage.setItem('token', data.token);

                Swal.fire({
                    icon: 'success',
                    title: 'Signup Successful!',
                    text: 'You can now login to your account.',
                    confirmButtonText: 'Go to Login',
                }).then(() => {
                    window.location.href = '/login';
                });
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Signup Failed',
                    text: data.message || 'Try again later.',
                });
            }
        } catch (err) {
            console.error('Signup error:', err);
            Swal.fire({
                icon: 'error',
                title: 'Something went wrong',
                text: 'Please try again later.',
            });
        }
    };

    const handleGoogleSuccess = async (credentialResponse) => {
        try {
            const response = await fetch('http://localhost:4400/auth/google', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ idToken: credentialResponse.credential }),
            });

            const data = await response.json();

            if (response.ok && data.Status === 'Success') {
                localStorage.setItem('teacherId', data.teacherId);
                localStorage.setItem('username', data.username);
                localStorage.setItem('role', data.role);
                localStorage.setItem('token', data.token);

                Swal.fire({
                    title: 'Signup Successful!',
                    text: 'Welcome to ThinkLoop 👋',
                    icon: 'success',
                    confirmButtonColor: '#7c3aed',
                    confirmButtonText: 'Go to Dashboard',
                }).then(() => {
                    window.location.href = '/dashboard';
                });
            } else {
                Swal.fire({
                    title: 'Google Signup Failed',
                    text: data.Error || 'Something went wrong with Google signup',
                    icon: 'error',
                    confirmButtonColor: '#ef4444',
                });
            }
        } catch (error) {
            console.error('Google signup error:', error);
            Swal.fire({
                title: 'Something went wrong',
                text: 'Please try again later.',
                icon: 'error',
                confirmButtonColor: '#ef4444',
            });
        }
    };

    const handleGoogleFailure = () => {
        Swal.fire({
            title: 'Google Signup Failed',
            text: 'Unable to authenticate with Google.',
            icon: 'error',
            confirmButtonColor: '#ef4444',
        });
    };

    return (
        <GoogleOAuthProvider clientId="337129937404-di21rnm0h239oerqutasfnrb9k95qjt0.apps.googleusercontent.com">
            <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-xs">
                <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl w-[92%] max-w-md p-8 relative animate-fade-in-up border border-gray-200">
                    <button
                        onClick={onClose}
                        className="absolute top-3 right-4 text-gray-400 hover:text-red-600 text-2xl"
                    >
                        ✕
                    </button>

                    <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-8">
                        Create Your Account
                    </h2>

                    <div className="space-y-4">
                        <input
                            type="text"
                            name="email"
                            placeholder="Email"
                            className="w-full px-5 py-3 text-sm border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
                            onChange={handleChange}
                            required
                        />
                        <input
                            type="text"
                            name="username"
                            placeholder="Username"
                            className="w-full px-5 py-3 text-sm border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
                            onChange={handleChange}
                            required
                        />
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            className="w-full px-5 py-3 text-sm border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <label className="flex items-start space-x-2 text-sm text-gray-600 mt-4 mb-6">
                        <input type="checkbox" className="mt-1" />
                        <span>Send me special offers, tips & recommendations.</span>
                    </label>

                    <button
                        className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-semibold tracking-wide transition duration-300 shadow-lg"
                        onClick={handleSubmit}
                    >
                        📧 Continue with SignUp
                    </button>

                    <div className="text-center text-gray-400 mt-6 mb-4">Or sign up with</div>

                    <div className="flex justify-center gap-4 mb-6">
                        <GoogleLogin
                            onSuccess={handleGoogleSuccess}
                            onError={handleGoogleFailure}
                            useOneTap
                        />
                        <button className="w-10 h-10 flex items-center justify-center text-xl rounded-full bg-gray-200 hover:bg-gray-300 shadow-md transition">f</button>
                        <button className="w-10 h-10 flex items-center justify-center text-xl rounded-full bg-gray-200 hover:bg-gray-300 shadow-md transition"></button>
                    </div>

                    <p className="text-sm text-center text-gray-600">
                        Already have an account?{' '}
                        <span
                            className="text-purple-600 font-semibold hover:underline cursor-pointer"
                            onClick={onSwitch}
                        >
                            Log in
                        </span>
                    </p>
                </div>
            </div>
        </GoogleOAuthProvider>
    );
};

export default SignUp;