import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaChargingStation, FaBolt, FaArrowLeft, FaPlus, FaTrash, FaEdit, FaUser, FaPhone, FaClock } from 'react-icons/fa';

const ManageSlots = () => {
  const { bunkId } = useParams();
  const navigate = useNavigate();
  const [bunkInfo, setBunkInfo] = useState(null);
  const [slots, setSlots] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newSlotNumber, setNewSlotNumber] = useState('');
  const [editingSlot, setEditingSlot] = useState(null);

  useEffect(() => {
    // Mock bunk data - Replace with API call
    const mockBunk = {
      id: bunkId || 1,
      name: 'Green Energy Charging Hub',
      address: 'MG Road, Bangalore, Karnataka 560001',
      phone: '+91 98765 43210',
      totalSlots: 10
    };

    // Mock slots data
    const mockSlots = [
      {
        id: 1,
        slotNumber: 'A-01',
        status: 'available',
        bookedBy: null,
        bookingTime: null,
        userName: null,
        userPhone: null
      },
      {
        id: 2,
        slotNumber: 'A-02',
        status: 'available',
        bookedBy: null,
        bookingTime: null,
        userName: null,
        userPhone: null
      },
      {
        id: 3,
        slotNumber: 'A-03',
        status: 'booked',
        bookedBy: 'user123',
        bookingTime: '2025-12-09 4:00 PM',
        userName: 'John Doe',
        userPhone: '+91 98765 11111'
      },
      {
        id: 4,
        slotNumber: 'A-04',
        status: 'charging',
        bookedBy: 'user456',
        bookingTime: '2025-12-09 2:30 PM',
        userName: 'Jane Smith',
        userPhone: '+91 98765 22222'
      },
      {
        id: 5,
        slotNumber: 'A-05',
        status: 'charging',
        bookedBy: 'user789',
        bookingTime: '2025-12-09 1:00 PM',
        userName: 'Mike Johnson',
        userPhone: '+91 98765 33333'
      },
      {
        id: 6,
        slotNumber: 'B-01',
        status: 'available',
        bookedBy: null,
        bookingTime: null,
        userName: null,
        userPhone: null
      },
      {
        id: 7,
        slotNumber: 'B-02',
        status: 'booked',
        bookedBy: 'user101',
        bookingTime: '2025-12-09 5:30 PM',
        userName: 'Sarah Williams',
        userPhone: '+91 98765 44444'
      },
      {
        id: 8,
        slotNumber: 'B-03',
        status: 'available',
        bookedBy: null,
        bookingTime: null,
        userName: null,
        userPhone: null
      },
      {
        id: 9,
        slotNumber: 'B-04',
        status: 'charging',
        bookedBy: 'user202',
        bookingTime: '2025-12-09 12:15 PM',
        userName: 'David Brown',
        userPhone: '+91 98765 55555'
      },
      {
        id: 10,
        slotNumber: 'B-05',
        status: 'available',
        bookedBy: null,
        bookingTime: null,
        userName: null,
        userPhone: null
      }
    ];

    setBunkInfo(mockBunk);
    setSlots(mockSlots);
  }, [bunkId]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'booked':
        return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'charging':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'available':
        return '✓';
      case 'booked':
        return '🕐';
      case 'charging':
        return '⚡';
      default:
        return '●';
    }
  };

  const handleStatusChange = (slotId, newStatus) => {
    setSlots(slots.map(slot => 
      slot.id === slotId 
        ? { ...slot, status: newStatus, bookedBy: newStatus === 'available' ? null : slot.bookedBy }
        : slot
    ));
    alert(`Slot status updated to ${newStatus}!`);
  };

  const handleAddSlot = () => {
    if (!newSlotNumber.trim()) {
      alert('Please enter a slot number');
      return;
    }

    const newSlot = {
      id: slots.length + 1,
      slotNumber: newSlotNumber,
      status: 'available',
      bookedBy: null,
      bookingTime: null,
      userName: null,
      userPhone: null
    };

    setSlots([...slots, newSlot]);
    setNewSlotNumber('');
    setShowAddModal(false);
    alert('New slot added successfully!');
  };

  const handleDeleteSlot = (slotId) => {
    if (window.confirm('Are you sure you want to delete this slot?')) {
      setSlots(slots.filter(slot => slot.id !== slotId));
      alert('Slot deleted successfully!');
    }
  };

  const stats = {
    total: slots.length,
    available: slots.filter(s => s.status === 'available').length,
    booked: slots.filter(s => s.status === 'booked').length,
    charging: slots.filter(s => s.status === 'charging').length
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/admin-dashboard')}
            className="flex items-center text-green-600 hover:text-green-700 font-semibold mb-4 transition"
          >
            <FaArrowLeft className="mr-2" />
            Back to Dashboard
          </button>
          
          {bunkInfo && (
            <>
              <h1 className="text-4xl font-bold text-gray-800 mb-2">
                Manage Slots - {bunkInfo.name}
              </h1>
              <p className="text-gray-600">{bunkInfo.address}</p>
            </>
          )}
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-gray-400">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium mb-1">Total Slots</p>
                <p className="text-3xl font-bold text-gray-800">{stats.total}</p>
              </div>
              <FaBolt className="text-gray-400 text-3xl" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium mb-1">Available</p>
                <p className="text-3xl font-bold text-green-600">{stats.available}</p>
              </div>
              <span className="text-3xl">✓</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium mb-1">Booked</p>
                <p className="text-3xl font-bold text-orange-600">{stats.booked}</p>
              </div>
              <span className="text-3xl">🕐</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium mb-1">Charging</p>
                <p className="text-3xl font-bold text-blue-600">{stats.charging}</p>
              </div>
              <span className="text-3xl">⚡</span>
            </div>
          </div>
        </div>

        {/* Add Slot Button */}
        <div className="mb-6 flex justify-end">
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition flex items-center shadow-lg"
          >
            <FaPlus className="mr-2" />
            Add New Slot
          </button>
        </div>

        {/* Slots Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {slots.map((slot) => (
            <div key={slot.id} className="bg-white rounded-xl shadow-lg overflow-hidden border-2 border-gray-200 hover:border-green-300 transition">
              {/* Slot Header */}
              <div className={`p-4 ${
                slot.status === 'available' ? 'bg-green-50' :
                slot.status === 'booked' ? 'bg-orange-50' :
                'bg-blue-50'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-2xl ${
                      slot.status === 'available' ? 'bg-green-200' :
                      slot.status === 'booked' ? 'bg-orange-200' :
                      'bg-blue-200'
                    }`}>
                      {getStatusIcon(slot.status)}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">Slot {slot.slotNumber}</h3>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border mt-1 ${getStatusColor(slot.status)}`}>
                        {slot.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteSlot(slot.id)}
                    className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>

              {/* Slot Body */}
              <div className="p-4">
                {/* Booking Info (if booked or charging) */}
                {(slot.status === 'booked' || slot.status === 'charging') && (
                  <div className="bg-gray-50 rounded-lg p-3 mb-4">
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center text-gray-700">
                        <FaUser className="mr-2 text-green-500" />
                        <span className="font-semibold">{slot.userName}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <FaPhone className="mr-2 text-green-500" />
                        <span>{slot.userPhone}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <FaClock className="mr-2 text-green-500" />
                        <span>{slot.bookingTime}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Status Change Buttons */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-gray-500 mb-2">Change Status:</p>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => handleStatusChange(slot.id, 'available')}
                      disabled={slot.status === 'available'}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold transition ${
                        slot.status === 'available'
                          ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                          : 'bg-green-100 text-green-700 hover:bg-green-200'
                      }`}
                    >
                      Available
                    </button>
                    <button
                      onClick={() => handleStatusChange(slot.id, 'booked')}
                      disabled={slot.status === 'booked'}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold transition ${
                        slot.status === 'booked'
                          ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                          : 'bg-orange-100 text-orange-700 hover:bg-orange-200'
                      }`}
                    >
                      Booked
                    </button>
                    <button
                      onClick={() => handleStatusChange(slot.id, 'charging')}
                      disabled={slot.status === 'charging'}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold transition ${
                        slot.status === 'charging'
                          ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                          : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                      }`}
                    >
                      Charging
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {slots.length === 0 && (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <FaBolt className="text-gray-300 text-6xl mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">No Slots Yet</h3>
            <p className="text-gray-600 mb-6">Add your first charging slot to get started</p>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition inline-flex items-center"
            >
              <FaPlus className="mr-2" />
              Add Slot
            </button>
          </div>
        )}
      </div>

      {/* Add Slot Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Add New Slot</h2>
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                Slot Number
              </label>
              <input
                type="text"
                value={newSlotNumber}
                onChange={(e) => setNewSlotNumber(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 focus:bg-white transition"
                placeholder="e.g., C-01"
              />
            </div>
            <div className="flex space-x-3">
              <button
                onClick={handleAddSlot}
                className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-semibold transition"
              >
                Add Slot
              </button>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setNewSlotNumber('');
                }}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageSlots;
