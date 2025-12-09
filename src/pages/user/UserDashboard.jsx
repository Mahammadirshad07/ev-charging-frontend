import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBolt, FaHistory, FaMapMarkerAlt, FaCheckCircle, FaSpinner, FaClock, FaSearch } from 'react-icons/fa';

const UserDashboard = () => {
  const [user, setUser] = useState(null);
  const [activeBookings, setActiveBookings] = useState([]);
  const [bookingHistory, setBookingHistory] = useState([]);
  const [stats, setStats] = useState({
    totalBookings: 0,
    activeBookings: 0,
    completedBookings: 0
  });

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user')) || {
      name: 'Test User',
      email: 'user@test.com'
    };
    setUser(userData);

    const mockActiveBookings = [
      {
        id: 1,
        bunkId: 1,
        bunkName: 'Green Energy Charging Hub',
        address: 'MG Road, Bangalore',
        slotNumber: 'A-05',
        bookingTime: '2025-12-09 3:00 PM',
        status: 'charging',
        progress: 65
      },
      {
        id: 2,
        bunkId: 2,
        bunkName: 'EcoCharge Station',
        address: 'Indiranagar, Bangalore',
        slotNumber: 'B-12',
        bookingTime: '2025-12-09 5:30 PM',
        status: 'booked',
        progress: 0
      }
    ];

    const mockHistory = [
      {
        id: 3,
        bunkName: 'PowerUp EV Center',
        address: 'Koramangala, Bangalore',
        slotNumber: 'C-08',
        bookingTime: '2025-12-08 2:00 PM',
        completedTime: '2025-12-08 3:30 PM',
        status: 'completed',
        duration: '1.5 hours'
      },
      {
        id: 4,
        bunkName: 'FastCharge Bunk',
        address: 'Whitefield, Bangalore',
        slotNumber: 'A-03',
        bookingTime: '2025-12-07 10:00 AM',
        completedTime: '2025-12-07 11:45 AM',
        status: 'completed',
        duration: '1.75 hours'
      },
      {
        id: 5,
        bunkName: 'Green Energy Charging Hub',
        address: 'MG Road, Bangalore',
        slotNumber: 'B-15',
        bookingTime: '2025-12-06 4:00 PM',
        completedTime: '2025-12-06 5:20 PM',
        status: 'completed',
        duration: '1.3 hours'
      }
    ];

    setActiveBookings(mockActiveBookings);
    setBookingHistory(mockHistory);
    setStats({
      totalBookings: mockActiveBookings.length + mockHistory.length,
      activeBookings: mockActiveBookings.length,
      completedBookings: mockHistory.length
    });
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'charging':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'booked':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'completed':
        return 'bg-gray-100 text-gray-700 border-gray-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'charging':
        return <FaSpinner className="animate-spin" />;
      case 'booked':
        return <FaClock />;
      case 'completed':
        return <FaCheckCircle />;
      default:
        return <FaClock />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Welcome back, {user?.name?.split(' ')[0]}! 👋
          </h1>
          <p className="text-gray-600">
            Manage your EV charging bookings and history
          </p>
        </div>

        {/* Stats Cards with SVG Icons */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Total Bookings Card */}
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium mb-1">Total Bookings</p>
                <p className="text-5xl font-bold">{stats.totalBookings}</p>
              </div>
              <div style={{
                backgroundColor: 'rgba(255, 255, 255, 0.3)',
                width: '64px',
                height: '64px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <svg style={{ width: '32px', height: '32px', color: 'white' }} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Active Bookings Card */}
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm font-medium mb-1">Active Bookings</p>
                <p className="text-5xl font-bold">{stats.activeBookings}</p>
              </div>
              <div style={{
                backgroundColor: 'rgba(255, 255, 255, 0.3)',
                width: '64px',
                height: '64px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <svg style={{ width: '32px', height: '32px', color: 'white' }} fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

          {/* Completed Card */}
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm font-medium mb-1">Completed</p>
                <p className="text-5xl font-bold">{stats.completedBookings}</p>
              </div>
              <div style={{
                backgroundColor: 'rgba(255, 255, 255, 0.3)',
                width: '64px',
                height: '64px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <svg style={{ width: '32px', height: '32px', color: 'white' }} fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl shadow-lg p-6 mb-8 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h2 className="text-2xl font-bold mb-2">Need to Charge?</h2>
              <p className="text-green-100">Find and book charging stations near you</p>
            </div>
            <Link
              to="/search-bunks"
              className="bg-white text-green-600 px-8 py-3 rounded-lg font-bold hover:bg-green-50 transition-all shadow-lg flex items-center space-x-2"
            >
              <FaSearch />
              <span>Find Stations</span>
            </Link>
          </div>
        </div>

        {/* Active Bookings */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
            <FaBolt className="text-green-500 mr-2" />
            Active Bookings
          </h2>
          
          {activeBookings.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-6">
              {activeBookings.map((booking) => (
                <div key={booking.id} className="bg-white rounded-xl shadow-lg p-6 border-2 border-green-200">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-3">
                      <div className="bg-green-100 p-3 rounded-lg">
                        <FaBolt className="text-green-600 text-2xl" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-800 text-lg">{booking.bunkName}</h3>
                        <p className="text-sm text-gray-600 flex items-center mt-1">
                          <FaMapMarkerAlt className="mr-1" />
                          {booking.address}
                        </p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border flex items-center space-x-1 ${getStatusBadge(booking.status)}`}>
                      {getStatusIcon(booking.status)}
                      <span className="ml-1 capitalize">{booking.status}</span>
                    </span>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Slot Number</p>
                        <p className="font-bold text-gray-800">{booking.slotNumber}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Booking Time</p>
                        <p className="font-bold text-gray-800 text-sm">{booking.bookingTime}</p>
                      </div>
                    </div>
                  </div>

                  {booking.status === 'charging' && (
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">Charging Progress</span>
                        <span className="text-sm font-bold text-green-600">{booking.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all"
                          style={{ width: `${booking.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}

                  {booking.status === 'booked' && (
                    <Link
                      to={`/bunk/${booking.bunkId}`}
                      state={{
                        bunk: {
                          id: booking.bunkId,
                          name: booking.bunkName,
                          address: booking.address,
                          mobile: '+91 98765 43210',
                          totalSlots: 10,
                        },
                      }}
                      className="block text-center bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-semibold transition"
                    >
                      View Details
                    </Link>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-lg p-12 text-center">
              <FaBolt className="text-gray-300 text-6xl mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">No Active Bookings</h3>
              <p className="text-gray-600 mb-6">Start by finding a charging station near you</p>
              <Link
                to="/search-bunks"
                className="inline-block bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                Find Stations
              </Link>
            </div>
          )}
        </div>

        {/* Booking History */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
            <FaHistory className="text-purple-500 mr-2" />
            Booking History
          </h2>
          
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            {bookingHistory.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b-2 border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Station</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Slot</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date & Time</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Duration</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {bookingHistory.map((booking) => (
                      <tr key={booking.id} className="hover:bg-gray-50 transition">
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-semibold text-gray-800">{booking.bunkName}</p>
                            <p className="text-xs text-gray-500">{booking.address}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="font-mono font-bold text-gray-700">{booking.slotNumber}</span>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm text-gray-700">{booking.bookingTime}</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm font-semibold text-gray-700">{booking.duration}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold border flex items-center space-x-1 w-fit ${getStatusBadge(booking.status)}`}>
                            <FaCheckCircle />
                            <span className="ml-1 capitalize">{booking.status}</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-12 text-center">
                <FaHistory className="text-gray-300 text-6xl mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-800 mb-2">No History Yet</h3>
                <p className="text-gray-600">Your completed bookings will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
