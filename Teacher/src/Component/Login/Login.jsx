import React, { useState } from 'react';
import Swal from 'sweetalert2';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';

const Login = ({ onClose, onSwitch }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch('http://localhost:4400/userlogin', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (response.ok && data.Status === 'Success') {
                localStorage.setItem('teacherId', data.teacherId);
                localStorage.setItem('username', data.username);
                localStorage.setItem('role', data.role);
                localStorage.setItem('token', data.token);

                Swal.fire({
                    title: 'Login Successful!',
                    text: 'Welcome back 👋',
                    icon: 'success',
                    confirmButtonColor: '#7c3aed',
                    confirmButtonText: 'Go to Dashboard',
                }).then(() => {
                    window.location.href = '/dashboard';
                });
            } else {
                Swal.fire({
                    title: 'Login Failed',
                    text: data.message || 'Invalid email or password',
                    icon: 'error',
                    confirmButtonColor: '#ef4444',
                });
            }
        } catch (error) {
            console.error('Login error:', error);
            Swal.fire({
                title: 'Something went wrong',
                text: 'Please try again later.',
                icon: 'error',
                confirmButtonColor: '#ef4444',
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
                    title: 'Login Successful!',
                    text: 'Welcome back 👋',
                    icon: 'success',
                    confirmButtonColor: '#7c3aed',
                    confirmButtonText: 'Go to Dashboard',
                }).then(() => {
                    window.location.href = '/dashboard';
                });
            } else {
                Swal.fire({
                    title: 'Google Login Failed',
                    text: data.Error || 'Something went wrong with Google login',
                    icon: 'error',
                    confirmButtonColor: '#ef4444',
                });
            }
        } catch (error) {
            console.error('Google login error:', error);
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
            title: 'Google Login Failed',
            text: 'Unable to authenticate with Google.',
            icon: 'error',
            confirmButtonColor: '#ef4444',
        });
    };

    return (
        <GoogleOAuthProvider clientId="337129937404-di21rnm0h239oerqutasfnrb9k95qjt0.apps.googleusercontent.com">
            <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm">
                <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl w-[92%] max-w-md p-8 relative animate-fade-in-up border border-gray-200">
                    <button
                        onClick={onClose}
                        className="absolute top-3 right-4 text-gray-400 hover:text-red-600 text-2xl"
                    >
                        ✕
                    </button>

                    <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-8">
                        Welcome Back
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <input
                                type="email"
                                placeholder="Email"
                                className="w-full px-5 py-3 text-sm border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <input
                                type="password"
                                placeholder="Password"
                                className="w-full px-5 py-3 text-sm border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-semibold tracking-wide transition duration-300 shadow-lg"
                        >
                            📧 Log In
                        </button>
                    </form>

                    <div className="text-center text-gray-400 mt-6 mb-4">Or continue with</div>

                    <div className="flex justify-center gap-4 mb-6">
                        <GoogleLogin
                            onSuccess={handleGoogleSuccess}
                            onError={handleGoogleFailure}
                            useOneTap
                        />
                        {/* Keep other buttons (Facebook, Apple) as placeholders */}
                        <button className="w-10 h-10 flex items-center justify-center text-xl rounded-full bg-gray-200 hover:bg-gray-300 shadow-md transition">f</button>
                        <button className="w-10 h-10 flex items-center justify-center text-xl rounded-full bg-gray-200 hover:bg-gray-300 shadow-md transition"></button>
                    </div>

                    <p className="text-center text-sm text-gray-600">
                        Don’t have an account?{' '}
                        <span
                            className="text-purple-600 font-semibold hover:underline cursor-pointer"
                            onClick={onSwitch}
                        >
                            Sign up
                        </span>
                    </p>
                </div>
            </div>
        </GoogleOAuthProvider>
    );
};

export default Login;