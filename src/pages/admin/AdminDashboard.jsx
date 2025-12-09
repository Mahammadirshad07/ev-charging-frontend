import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBolt, FaChargingStation, FaClock, FaCheckCircle, FaUsers, FaMapMarkerAlt, FaPhone, FaEdit, FaTrash, FaPlus } from 'react-icons/fa';

const AdminDashboard = () => {
  const [admin, setAdmin] = useState(null);
  const [bunks, setBunks] = useState([]);
  const [stats, setStats] = useState({
    totalBunks: 0,
    totalSlots: 0,
    activeBookings: 0,
    totalRevenue: 0
  });
  const [recentBookings, setRecentBookings] = useState([]);

  useEffect(() => {
    // Mock admin data
    const adminData = JSON.parse(localStorage.getItem('user')) || {
      name: 'Admin User',
      username: 'admin'
    };
    setAdmin(adminData);

    // Mock bunks data
    const mockBunks = [
      {
        id: 1,
        name: 'Green Energy Charging Hub',
        address: 'MG Road, Bangalore, Karnataka 560001',
        phone: '+91 98765 43210',
        totalSlots: 10,
        availableSlots: 5,
        bookedSlots: 3,
        chargingSlots: 2,
        status: 'active'
      },
      {
        id: 2,
        name: 'EcoCharge Station',
        address: 'Indiranagar, Bangalore, Karnataka 560038',
        phone: '+91 98765 43211',
        totalSlots: 8,
        availableSlots: 3,
        bookedSlots: 2,
        chargingSlots: 3,
        status: 'active'
      },
      {
        id: 3,
        name: 'PowerUp EV Center',
        address: 'Koramangala, Bangalore, Karnataka 560034',
        phone: '+91 98765 43212',
        totalSlots: 6,
        availableSlots: 0,
        bookedSlots: 1,
        chargingSlots: 5,
        status: 'active'
      }
    ];

    // Mock recent bookings
    const mockRecentBookings = [
      {
        id: 1,
        bunkName: 'Green Energy Charging Hub',
        slotNumber: 'A-05',
        userName: 'John Doe',
        userPhone: '+91 98765 11111',
        bookingTime: '2025-12-09 2:30 PM',
        status: 'charging'
      },
      {
        id: 2,
        bunkName: 'EcoCharge Station',
        slotNumber: 'B-12',
        userName: 'Jane Smith',
        userPhone: '+91 98765 22222',
        bookingTime: '2025-12-09 3:15 PM',
        status: 'booked'
      },
      {
        id: 3,
        bunkName: 'PowerUp EV Center',
        slotNumber: 'C-08',
        userName: 'Mike Johnson',
        userPhone: '+91 98765 33333',
        bookingTime: '2025-12-09 1:45 PM',
        status: 'charging'
      },
      {
        id: 4,
        bunkName: 'Green Energy Charging Hub',
        slotNumber: 'A-03',
        userName: 'Sarah Williams',
        userPhone: '+91 98765 44444',
        bookingTime: '2025-12-09 4:00 PM',
        status: 'booked'
      }
    ];

    setBunks(mockBunks);
    setRecentBookings(mockRecentBookings);

    // Calculate stats
    const totalSlots = mockBunks.reduce((sum, bunk) => sum + bunk.totalSlots, 0);
    const activeBookings = mockBunks.reduce((sum, bunk) => sum + bunk.bookedSlots + bunk.chargingSlots, 0);

    setStats({
      totalBunks: mockBunks.length,
      totalSlots: totalSlots,
      activeBookings: activeBookings,
      totalRevenue: 45250 // Mock revenue
    });
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'charging':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'booked':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'active':
        return 'bg-green-100 text-green-700 border-green-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const handleDeleteBunk = (bunkId) => {
    if (window.confirm('Are you sure you want to delete this bunk?')) {
      setBunks(bunks.filter(bunk => bunk.id !== bunkId));
      alert('Bunk deleted successfully!');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Admin Dashboard 👨‍💼
          </h1>
          <p className="text-gray-600">
            Manage your EV charging stations and bookings
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {/* Total Bunks */}
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm font-medium mb-1">Total Stations</p>
                <p className="text-5xl font-bold">{stats.totalBunks}</p>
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
                <FaChargingStation style={{ fontSize: '32px', color: 'white' }} />
              </div>
            </div>
          </div>

          {/* Total Slots */}
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium mb-1">Total Slots</p>
                <p className="text-5xl font-bold">{stats.totalSlots}</p>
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
                <FaBolt style={{ fontSize: '32px', color: 'white' }} />
              </div>
            </div>
          </div>

          {/* Active Bookings */}
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm font-medium mb-1">Active Bookings</p>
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
                <FaUsers style={{ fontSize: '32px', color: 'white' }} />
              </div>
            </div>
          </div>

          {/* Total Revenue */}
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm font-medium mb-1">Total Revenue</p>
                <p className="text-5xl font-bold">₹{(stats.totalRevenue / 1000).toFixed(1)}k</p>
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
                  <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl shadow-lg p-6 mb-8 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h2 className="text-2xl font-bold mb-2">Add New Charging Station</h2>
              <p className="text-green-100">Expand your network and reach more customers</p>
            </div>
            <Link
              to="/create-bunk"
              className="bg-white text-green-600 px-8 py-3 rounded-lg font-bold hover:bg-green-50 transition-all shadow-lg flex items-center space-x-2"
            >
              <FaPlus />
              <span>Create Station</span>
            </Link>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* My Charging Stations */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <FaChargingStation className="text-green-500 mr-2" />
              My Charging Stations
            </h2>

            <div className="space-y-4">
              {bunks.map((bunk) => (
                <div key={bunk.id} className="bg-white rounded-xl shadow-lg p-6 border-2 border-gray-200 hover:border-green-300 transition">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-4">
                      <div className="bg-green-100 p-3 rounded-lg">
                        <FaChargingStation className="text-green-600 text-2xl" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-800 text-lg mb-1">{bunk.name}</h3>
                        <p className="text-sm text-gray-600 flex items-start mb-2">
                          <FaMapMarkerAlt className="mt-0.5 mr-1 flex-shrink-0" />
                          {bunk.address}
                        </p>
                        <p className="text-sm text-gray-600 flex items-center">
                          <FaPhone className="mr-1" />
                          {bunk.phone}
                        </p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(bunk.status)}`}>
                      {bunk.status.toUpperCase()}
                    </span>
                  </div>

                  {/* Slot Statistics */}
                  <div className="grid grid-cols-4 gap-4 mb-4 bg-gray-50 rounded-lg p-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-800">{bunk.totalSlots}</p>
                      <p className="text-xs text-gray-500 mt-1">Total</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-green-600">{bunk.availableSlots}</p>
                      <p className="text-xs text-gray-500 mt-1">Available</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-orange-600">{bunk.bookedSlots}</p>
                      <p className="text-xs text-gray-500 mt-1">Booked</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-blue-600">{bunk.chargingSlots}</p>
                      <p className="text-xs text-gray-500 mt-1">Charging</p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center space-x-3">
                    <Link
                      to={`/manage-slots/${bunk.id}`}
                      className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-semibold transition text-center"
                    >
                      Manage Slots
                    </Link>
                    <button className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg transition">
                      <FaEdit size={18} />
                    </button>
                    <button 
                      onClick={() => handleDeleteBunk(bunk.id)}
                      className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition"
                    >
                      <FaTrash size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Bookings */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <FaClock className="text-blue-500 mr-2" />
              Recent Bookings
            </h2>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="max-h-[800px] overflow-y-auto">
                {recentBookings.map((booking) => (
                  <div key={booking.id} className="p-4 border-b border-gray-200 hover:bg-gray-50 transition">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-bold text-gray-800 text-sm">{booking.bunkName}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(booking.status)}`}>
                        {booking.status}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mb-1">
                      <strong>Slot:</strong> {booking.slotNumber}
                    </p>
                    <p className="text-xs text-gray-600 mb-1">
                      <strong>Customer:</strong> {booking.userName}
                    </p>
                    <p className="text-xs text-gray-600 mb-1">
                      <strong>Phone:</strong> {booking.userPhone}
                    </p>
                    <p className="text-xs text-gray-500">
                      {booking.bookingTime}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
