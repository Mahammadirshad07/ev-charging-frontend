import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaChargingStation, FaMapMarkerAlt, FaPhone, FaBuilding, FaBolt, FaArrowLeft } from 'react-icons/fa';

const CreateBunk = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    phone: '',
    latitude: '',
    longitude: '',
    totalSlots: '',
    description: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleGetCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData({
            ...formData,
            latitude: position.coords.latitude.toFixed(6),
            longitude: position.coords.longitude.toFixed(6)
          });
          alert('Location captured successfully!');
        },
        (error) => {
          alert('Unable to get location. Please enter manually.');
        }
      );
    } else {
      alert('Geolocation is not supported by your browser.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (formData.totalSlots < 1 || formData.totalSlots > 50) {
      setError('Number of slots must be between 1 and 50');
      return;
    }

    if (!formData.latitude || !formData.longitude) {
      setError('Please provide location coordinates');
      return;
    }

    setLoading(true);

    try {
      console.log('Create Bunk data:', formData);
      
      // TODO: Replace with actual API call to Django backend
      // const response = await axios.post('http://localhost:8000/api/bunks/create/', formData);

      // Simulate API call
      setTimeout(() => {
        setLoading(false);
        alert('Charging station created successfully!');
        navigate('/admin-dashboard');
      }, 1500);

    } catch (err) {
      setError('Failed to create charging station. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/admin-dashboard')}
            className="flex items-center text-green-600 hover:text-green-700 font-semibold mb-4 transition"
          >
            <FaArrowLeft className="mr-2" />
            Back to Dashboard
          </button>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Create New Charging Station
          </h1>
          <p className="text-gray-600">
            Add a new EV charging bunk to your network
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          {/* Error Message */}
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Station Name */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                <FaBuilding className="inline mr-2 text-green-500" />
                Station Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 focus:bg-white transition"
                placeholder="e.g., Green Energy Charging Hub"
                required
              />
            </div>

            {/* Address */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                <FaMapMarkerAlt className="inline mr-2 text-green-500" />
                Street Address *
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 focus:bg-white transition"
                placeholder="e.g., 123 MG Road"
                required
              />
            </div>

            {/* City, State, Pincode */}
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  City *
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 focus:bg-white transition"
                  placeholder="Bangalore"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  State *
                </label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 focus:bg-white transition"
                  placeholder="Karnataka"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Pincode *
                </label>
                <input
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 focus:bg-white transition"
                  placeholder="560001"
                  required
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                <FaPhone className="inline mr-2 text-green-500" />
                Contact Phone *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 focus:bg-white transition"
                placeholder="+91 98765 43210"
                required
              />
            </div>

            {/* Location Coordinates */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Location Coordinates *
              </label>
              <div className="grid md:grid-cols-2 gap-4 mb-3">
                <div>
                  <input
                    type="number"
                    step="any"
                    name="latitude"
                    value={formData.latitude}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 focus:bg-white transition"
                    placeholder="Latitude (e.g., 12.9716)"
                    required
                  />
                </div>
                <div>
                  <input
                    type="number"
                    step="any"
                    name="longitude"
                    value={formData.longitude}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 focus:bg-white transition"
                    placeholder="Longitude (e.g., 77.5946)"
                    required
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={handleGetCurrentLocation}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold transition text-sm flex items-center"
              >
                <FaMapMarkerAlt className="mr-2" />
                Use Current Location
              </button>
            </div>

            {/* Total Slots */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                <FaBolt className="inline mr-2 text-green-500" />
                Number of Charging Slots *
              </label>
              <input
                type="number"
                name="totalSlots"
                value={formData.totalSlots}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 focus:bg-white transition"
                placeholder="e.g., 10"
                min="1"
                max="50"
                required
              />
              <p className="text-sm text-gray-500 mt-1">Enter a number between 1 and 50</p>
            </div>

            {/* Description */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Description (Optional)
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 focus:bg-white transition"
                placeholder="Add any additional information about the charging station..."
              ></textarea>
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
              <p className="text-sm text-blue-800">
                <strong>Note:</strong> Once created, all slots will be automatically set to "Available" status. You can manage individual slots later from the dashboard.
              </p>
            </div>

            {/* Submit Buttons */}
            <div className="flex items-center space-x-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-lg font-bold hover:from-green-600 hover:to-green-700 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Creating Station...
                  </span>
                ) : (
                  'Create Charging Station'
                )}
              </button>
              <button
                type="button"
                onClick={() => navigate('/admin-dashboard')}
                className="px-8 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>

        {/* Help Section */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Need Help?</h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <strong>Getting Location:</strong>
              <p>Click "Use Current Location" or enter coordinates manually from Google Maps</p>
            </div>
            <div>
              <strong>Slot Capacity:</strong>
              <p>Recommend 5-15 slots for small stations, 15-30 for medium, 30+ for large</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateBunk;
