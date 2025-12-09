// src/components/user/MapView.jsx
import React, { useState, useCallback } from 'react';
import {
  GoogleMap,
  useJsApiLoader,
  Marker,
  InfoWindow,
} from '@react-google-maps/api';
import { FaBolt, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';

const containerStyle = {
  width: '100%',
  height: '500px',
  borderRadius: '12px',
};

const defaultCenter = {
  lat: 12.9716,  // Bangalore default
  lng: 77.5946,
};

const MapView = ({ bunks = [], onBunkSelect }) => {
  const [map, setMap] = useState(null);
  const [selectedBunk, setSelectedBunk] = useState(null);
  const [userLocation, setUserLocation] = useState(defaultCenter);

  // DEBUG: check if env key is loaded
  console.log('VITE KEY:', import.meta.env.VITE_GOOGLE_MAPS_API_KEY);

  const { isLoaded, loadError } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '',
  });

  const onLoad = useCallback((mapInstance) => {
    setMap(mapInstance);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const pos = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setUserLocation(pos);
          mapInstance.panTo(pos);
        },
        () => {
          console.log('User denied geolocation, using default center');
        }
      );
    }
  }, []);

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  if (loadError) {
    return (
      <div className="flex items-center justify-center h-96 bg-gray-100 rounded-xl">
        <p className="text-red-500 text-sm">
          Failed to load map. Check your API key.
        </p>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-96 bg-gray-100 rounded-xl">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading map...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={userLocation}
        zoom={12}
        onLoad={onLoad}
        onUnmount={onUnmount}
        options={{
          zoomControl: true,
          streetViewControl: false,
          mapTypeControl: false,
          fullscreenControl: true,
        }}
      >
        {/* User location marker */}
        <Marker
          position={userLocation}
          icon={{
            path: window.google.maps.SymbolPath.CIRCLE,
            scale: 8,
            fillColor: '#3B82F6',
            fillOpacity: 1,
            strokeColor: '#ffffff',
            strokeWeight: 2,
          }}
        />

        {/* Bunk markers */}
        {bunks.map((bunk) => (
          <Marker
            key={bunk.id}
            position={{ lat: bunk.latitude, lng: bunk.longitude }}
            onClick={() => setSelectedBunk(bunk)}
            icon={{
              url:
                'data:image/svg+xml;charset=UTF-8,' +
                encodeURIComponent(`
                  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="#10b981">
                    <path d="M12 2C8.134 2 5 5.134 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.866-3.134-7-7-7zm1.707 7.293l-1 1A.997.997 0 0112 10.5V7a1 1 0 10-2 0v3.5a3 3 0 00.879 2.121l.293.293-1.586 1.586a1 1 0 101.414 1.414l4-4a1 1 0 10-1.414-1.414z"/>
                  </svg>
                `),
              scaledSize: new window.google.maps.Size(40, 40),
            }}
          />
        ))}

        {/* Info window */}
        {selectedBunk && (
          <InfoWindow
            position={{ lat: selectedBunk.latitude, lng: selectedBunk.longitude }}
            onCloseClick={() => setSelectedBunk(null)}
          >
            <div className="p-2 max-w-xs">
              <div className="flex items-start space-x-3">
                <div className="bg-green-100 p-2 rounded-lg">
                  <FaBolt className="text-green-600 text-xl" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-1 text-sm">
                    {selectedBunk.name}
                  </h3>
                  <p className="text-xs text-gray-600 flex items-start mb-1">
                    <FaMapMarkerAlt className="mt-0.5 mr-1 flex-shrink-0" />
                    {selectedBunk.address}
                  </p>
                  <p className="text-xs text-gray-700 flex items-center mb-1">
                    <FaPhone className="mr-1" />
                    {selectedBunk.mobile}
                  </p>
                  <p className="text-xs mb-2">
                    <span
                      className={`inline-block px-2 py-1 rounded ${
                        selectedBunk.availableSlots > 0
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {selectedBunk.availableSlots > 0
                        ? `${selectedBunk.availableSlots} slots available`
                        : 'No slots available'}
                    </span>
                  </p>
                  <button
                    onClick={() => {
                      if (onBunkSelect) onBunkSelect(selectedBunk);
                    }}
                    className="w-full bg-green-500 hover:bg-green-600 text-white px-3 py-1.5 rounded text-xs font-semibold transition"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
};

export default React.memo(MapView);
