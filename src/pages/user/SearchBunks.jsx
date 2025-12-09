// src/pages/user/SearchBunks.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MapView from '../../components/user/MapView';
import { FaBolt, FaMapMarkerAlt, FaPhone, FaSearch } from 'react-icons/fa';

const SearchBunks = () => {
  const navigate = useNavigate();
  const [bunks, setBunks] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredBunks, setFilteredBunks] = useState([]);

  // Mock data – later replace with API call to Django
  useEffect(() => {
    const mockBunks = [
      {
        id: 1,
        name: 'Green Energy Charging Hub',
        address: 'MG Road, Bangalore, Karnataka 560001',
        mobile: '+91 98765 43210',
        latitude: 12.9716,
        longitude: 77.5946,
        availableSlots: 5,
        totalSlots: 10,
      },
      {
        id: 2,
        name: 'EcoCharge Station',
        address: 'Indiranagar, Bangalore, Karnataka 560038',
        mobile: '+91 98765 43211',
        latitude: 12.9784,
        longitude: 77.6408,
        availableSlots: 3,
        totalSlots: 8,
      },
      {
        id: 3,
        name: 'PowerUp EV Center',
        address: 'Koramangala, Bangalore, Karnataka 560034',
        mobile: '+91 98765 43212',
        latitude: 12.9352,
        longitude: 77.6245,
        availableSlots: 0,
        totalSlots: 6,
      },
      {
        id: 4,
        name: 'FastCharge Bunk',
        address: 'Whitefield, Bangalore, Karnataka 560066',
        mobile: '+91 98765 43213',
        latitude: 12.9698,
        longitude: 77.7499,
        availableSlots: 8,
        totalSlots: 12,
      },
    ];

    setBunks(mockBunks);
    setFilteredBunks(mockBunks);
  }, []);

  // Filter by search text
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredBunks(bunks);
      return;
    }

    const q = searchQuery.toLowerCase();
    const filtered = bunks.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.address.toLowerCase().includes(q) ||
        b.mobile.toLowerCase().includes(q)
    );
    setFilteredBunks(filtered);
  }, [searchQuery, bunks]);

  const handleBunkSelect = (bunk) => {
    // Navigate to bunk details page with URL param + optional state
    navigate(`/bunk/${bunk.id}`, { state: { bunk } });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Find Charging Stations Near You
          </h1>
          <p className="text-gray-600">
            Search and view EV recharge bunks on map and list
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <FaSearch className="absolute left-4 top-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by station name, area, or phone..."
              className="w-full pl-12 pr-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 shadow-sm"
            />
          </div>
        </div>

        {/* Map + List Layout */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Map */}
          <div className="lg:col-span-2">
            <div className="bg-white p-4 rounded-xl shadow-lg">
              <MapView bunks={filteredBunks} onBunkSelect={handleBunkSelect} />
            </div>
          </div>

          {/* List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-4 max-h-[600px] overflow-y-auto">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Available Stations ({filteredBunks.length})
              </h2>

              {filteredBunks.length === 0 && (
                <p className="text-gray-500 text-sm">
                  No stations found. Try a different search.
                </p>
              )}

              <div className="space-y-4">
                {filteredBunks.map((bunk) => (
                  <div
                    key={bunk.id}
                    onClick={() => handleBunkSelect(bunk)}
                    className="border-2 border-gray-200 rounded-lg p-4 hover:border-green-500 hover:shadow-md transition cursor-pointer"
                  >
                    <div className="flex items-start space-x-3 mb-3">
                      <div className="bg-green-100 p-2 rounded-lg">
                        <FaBolt className="text-green-600 text-xl" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800">
                          {bunk.name}
                        </h3>
                        <p className="text-xs text-gray-600 flex items-start mt-1">
                          <FaMapMarkerAlt className="mt-0.5 mr-1 flex-shrink-0" />
                          {bunk.address}
                        </p>
                        <p className="text-xs text-gray-600 flex items-center mt-1">
                          <FaPhone className="mr-1" />
                          {bunk.mobile}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full ${
                          bunk.availableSlots > 0
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {bunk.availableSlots > 0
                          ? `${bunk.availableSlots}/${bunk.totalSlots} Slots Available`
                          : 'No Slots Available'}
                      </span>
                      <button
                        className="text-xs text-green-600 font-semibold hover:underline"
                        onClick={(e) => {
                          e.stopPropagation(); // prevent card onClick firing twice
                          handleBunkSelect(bunk);
                        }}
                      >
                        View Details →
                      </button>
                    </div>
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

export default SearchBunks;
