import React from 'react';
import { Link } from 'react-router-dom';
import { FaBolt, FaMapMarkerAlt, FaClock, FaMobileAlt, FaCheckCircle, FaChargingStation } from 'react-icons/fa';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-600 via-indigo-700 to-blue-800 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-10 w-72 h-72 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full mb-8 shadow-2xl">
            <FaBolt className="text-white text-6xl" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Power Your Journey with
            <span className="block text-green-400 mt-2">EV Recharge Bunk</span>
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-gray-200 max-w-3xl mx-auto">
            Find, Book & Charge your Electric Vehicle hassle-free. Skip the queue with smart slot booking!
          </p>

          {/* CTA + Email field */}
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/register" 
              className="bg-gradient-to-r from-green-500 to-green-600 text-white px-10 py-4 rounded-xl font-bold text-lg hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all shadow-2xl"
            >
              Get Started Free
            </Link>

            <div className="flex items-center bg-white rounded-xl overflow-hidden shadow-2xl max-w-md w-full">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 text-gray-800 text-base outline-none"
              />
              <button className="bg-green-500 hover:bg-green-600 text-white font-semibold px-5 py-3 text-sm h-full">
                Notify Me
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Why Choose EV Recharge Bunk?
            </h2>
            <p className="text-gray-600 text-lg">
              Everything you need for a seamless charging experience
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all">
              <div className="bg-gradient-to-br from-green-500 to-green-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6 shadow-lg">
                <FaMapMarkerAlt className="text-white text-3xl" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Find Nearby Stations</h3>
              <p className="text-gray-600">
                Locate EV charging bunks near you with integrated Google Maps
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6 shadow-lg">
                <FaClock className="text-white text-3xl" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Real-Time Availability</h3>
              <p className="text-gray-600">
                Check slot availability in real-time and book instantly
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all">
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6 shadow-lg">
                <FaChargingStation className="text-white text-3xl" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Fast Charging</h3>
              <p className="text-gray-600">
                Get real-time charging status updates and notifications
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all">
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6 shadow-lg">
                <FaMobileAlt className="text-white text-3xl" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Easy Booking</h3>
              <p className="text-gray-600">
                Book your charging slot with just a few clicks
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              How It Works
            </h2>
            <p className="text-gray-600 text-lg">
              Get charged in 3 simple steps
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="relative inline-block mb-6">
                <div className="bg-gradient-to-br from-green-500 to-green-600 text-white w-24 h-24 rounded-full flex items-center justify-center text-4xl font-bold shadow-2xl">
                  1
                </div>
                <div className="absolute -top-2 -right-2 bg-green-400 w-8 h-8 rounded-full animate-ping"></div>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">Search</h3>
              <p className="text-gray-600 text-lg">
                Find EV charging bunks near your location using our map
              </p>
            </div>

            <div className="text-center">
              <div className="relative inline-block mb-6">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white w-24 h-24 rounded-full flex items-center justify-center text-4xl font-bold shadow-2xl">
                  2
                </div>
                <div className="absolute -top-2 -right-2 bg-blue-400 w-8 h-8 rounded-full animate-ping"></div>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">Book</h3>
              <p className="text-gray-600 text-lg">
                Select available slot and book your charging time
              </p>
            </div>

            <div className="text-center">
              <div className="relative inline-block mb-6">
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white w-24 h-24 rounded-full flex items-center justify-center text-4xl font-bold shadow-2xl">
                  3
                </div>
                <div className="absolute -top-2 -right-2 bg-purple-400 w-8 h-8 rounded-full animate-ping"></div>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">Charge</h3>
              <p className="text-gray-600 text-lg">
                Visit the bunk and charge your EV hassle-free
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">
                Skip the Queue, Save Your Time
              </h2>
              <p className="text-gray-600 text-lg mb-8">
                No more waiting in long queues at charging stations. Book your slot in advance and charge when you arrive!
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <FaCheckCircle className="text-green-500 text-2xl mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-800 text-lg">Reduce Wait Time</h4>
                    <p className="text-gray-600">Pre-book slots and avoid unnecessary waiting</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <FaCheckCircle className="text-green-500 text-2xl mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-800 text-lg">Track Charging Status</h4>
                    <p className="text-gray-600">Get real-time updates on your charging progress</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <FaCheckCircle className="text-green-500 text-2xl mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-800 text-lg">24/7 Accessibility</h4>
                    <p className="text-gray-600">Book slots anytime, anywhere from your device</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-3xl p-8 shadow-2xl transform rotate-3">
                <div className="bg-white rounded-2xl p-8 transform -rotate-3">
                  <FaBolt className="text-green-500 text-6xl mb-4" />
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Ready to Go Electric?</h3>
                  <p className="text-gray-600 mb-6">Join thousands of EV owners charging smarter</p>
                  <div className="bg-green-100 rounded-lg p-4">
                    <p className="text-green-800 font-semibold text-center">100% Free to Use</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Start Your EV Journey?
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Join our community and experience hassle-free EV charging today
          </p>
          <Link 
            to="/register" 
            className="inline-block bg-gradient-to-r from-green-500 to-green-600 text-white px-12 py-4 rounded-xl font-bold text-lg hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all shadow-2xl"
          >
            Create Free Account
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
