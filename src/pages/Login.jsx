import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaBolt, FaUser, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      console.log('Login data:', formData);
      
      setTimeout(() => {
        // Get registered user data
        const registeredUser = JSON.parse(localStorage.getItem('registeredUser'));
        
        // Check if username matches
        if (registeredUser && registeredUser.username === formData.username) {
          // Use registered user data
          const role = registeredUser.role || 'user';
          
          localStorage.setItem('token', 'mock-token-123');
          localStorage.setItem('role', role);
          localStorage.setItem('user', JSON.stringify({
            username: registeredUser.username,
            name: registeredUser.name,
            email: registeredUser.email
          }));
          
          setLoading(false);
          
          // Navigate based on role
          if (role === 'admin') {
            navigate('/admin-dashboard');
          } else {
            navigate('/user-dashboard');
          }
        } else {
          // Demo login fallback
          const role = formData.username.includes('admin') ? 'admin' : 'user';
          
          localStorage.setItem('token', 'mock-token-123');
          localStorage.setItem('role', role);
          localStorage.setItem('user', JSON.stringify({
            username: formData.username,
            name: formData.username.charAt(0).toUpperCase() + formData.username.slice(1)
          }));
          
          setLoading(false);
          
          if (role === 'admin') {
            navigate('/admin-dashboard');
          } else {
            navigate('/user-dashboard');
          }
        }
      }, 1000);

    } catch (err) {
      setError('Invalid username or password. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 flex items-center justify-center px-4 py-8">
      <div className="max-w-md w-full">
        {/* Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {/* Logo & Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full mb-6 shadow-lg">
              <FaBolt className="text-white text-5xl" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              Welcome Back!
            </h2>
            <p className="text-gray-600">
              Login to charge your journey ⚡
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6 text-center text-sm">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2 text-sm">
                Username
              </label>
              <div className="relative">
                <FaUser className="absolute left-4 top-3.5 text-gray-400" />
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className="w-full pl-11 pr-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 focus:bg-white transition-all"
                  placeholder="Enter your username"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2 text-sm">
                Password
              </label>
              <div className="relative">
                <FaLock className="absolute left-4 top-3.5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full pl-11 pr-11 py-3 bg-gray-50 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 focus:bg-white transition-all"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3.5 text-gray-400 hover:text-green-600 transition"
                >
                  {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                </button>
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-2 focus:ring-green-500" 
                />
                <span className="ml-2 text-gray-600">Remember me</span>
              </label>
              <Link 
                to="/forgot-password" 
                className="text-green-600 font-semibold hover:text-green-700 hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3.5 rounded-lg font-bold text-base hover:from-green-600 hover:to-green-700 transform hover:scale-[1.02] transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading ? 'Logging in...' : 'Login Now'}
            </button>
          </form>

          {/* Demo Info
          <div className="mt-6 p-4 bg-gradient-to-r from-blue-100 to-blue-200 rounded-lg border border-blue-300">
            <p className="text-xs font-bold text-blue-900 mb-2">
              🔐 Demo Credentials
            </p>
            <div className="space-y-1 text-xs text-blue-800">
              <p><strong>Username:</strong> testuser</p>
              <p><strong>Admin:</strong> admin</p>
              <p><strong>Password:</strong> any password</p>
            </div>
          </div> */}

          {/* Register Link */}
          <p className="text-center text-gray-600 mt-6 text-sm">
            Don't have an account?{' '}
            <Link 
              to="/register" 
              className="text-green-600 font-bold hover:text-green-700 hover:underline"
            >
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
