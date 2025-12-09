import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { FaBolt, FaMapMarkerAlt, FaPhone, FaArrowLeft } from "react-icons/fa";

const BunkDetails = () => {
  const { bunkId } = useParams(); // match :bunkId in App.jsx
  const location = useLocation();
  const navigate = useNavigate();
  const [bunk, setBunk] = useState(null);
  const [slots, setSlots] = useState([]);
  const [bookingSuccess, setBookingSuccess] = useState("");

  // Load bunk data (from state or mock by id)
  useEffect(() => {
    if (location.state?.bunk) {
      setBunk(location.state.bunk);
    } else {
      // Fallback mock data if user opens /bunk/:bunkId directly
      const mockBunks = [
        {
          id: 1,
          name: "Green Energy Charging Hub",
          address: "MG Road, Bangalore, Karnataka 560001",
          mobile: "+91 98765 43210",
          latitude: 12.9716,
          longitude: 77.5946,
          availableSlots: 5,
          totalSlots: 10,
        },
        {
          id: 2,
          name: "EcoCharge Station",
          address: "Indiranagar, Bangalore, Karnataka 560038",
          mobile: "+91 98765 43211",
          latitude: 12.9784,
          longitude: 77.6408,
          availableSlots: 3,
          totalSlots: 8,
        },
      ];

      const found = mockBunks.find(
        (b) => String(b.id) === String(bunkId)
      );
      setBunk(found || null);
    }
  }, [bunkId, location.state]);

  // Mock slots for this bunk
  useEffect(() => {
    if (!bunk) return;

    const mockSlots = [
      { id: 1, slotNumber: "A-01", status: "available" },
      { id: 2, slotNumber: "A-02", status: "available" },
      { id: 3, slotNumber: "A-03", status: "booked" },
      { id: 4, slotNumber: "A-04", status: "charging" },
      { id: 5, slotNumber: "B-01", status: "available" },
      { id: 6, slotNumber: "B-02", status: "booked" },
    ];

    setSlots(mockSlots);
  }, [bunk]);

  const getStatusBadge = (status) => {
    switch (status) {
      case "available":
        return "bg-green-100 text-green-700";
      case "booked":
        return "bg-orange-100 text-orange-700";
      case "charging":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const handleBookSlot = (slot) => {
    // Update local slot status
    setSlots((prev) =>
      prev.map((s) =>
        s.id === slot.id ? { ...s, status: "booked" } : s
      )
    );

    // Save mock booking to localStorage
    const existing = JSON.parse(localStorage.getItem("userBookings") || "[]");
    const newBooking = {
      id: Date.now(),
      bunkName: bunk.name,
      address: bunk.address,
      slotNumber: slot.slotNumber,
      bookingTime: new Date().toLocaleString(),
      status: "booked",
    };
    localStorage.setItem(
      "userBookings",
      JSON.stringify([newBooking, ...existing])
    );

    setBookingSuccess(
      `Slot ${slot.slotNumber} booked successfully at ${bunk.name}!`
    );
    setTimeout(() => setBookingSuccess(""), 4000);
  };

  if (!bunk) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">
          Station not found. Go back and select a station.
        </p>
      </div>
    );
  }

  const totalSlots = slots.length;
  const availableSlots = slots.filter((s) => s.status === "available").length;
  const bookedSlots = slots.filter((s) => s.status === "booked").length;
  const chargingSlots = slots.filter((s) => s.status === "charging").length;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-green-600 hover:text-green-700 font-semibold mb-4"
        >
          <FaArrowLeft className="mr-2" />
          Back
        </button>

        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-start space-x-4">
              <div className="bg-green-100 p-3 rounded-full">
                <FaBolt className="text-green-600 text-3xl" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800 mb-1">
                  {bunk.name}
                </h1>
                <p className="text-sm text-gray-600 flex items-start mb-1">
                  <FaMapMarkerAlt className="mt-0.5 mr-1 flex-shrink-0" />
                  {bunk.address}
                </p>
                <p className="text-sm text-gray-600 flex items-center">
                  <FaPhone className="mr-1" />
                  {bunk.mobile}
                </p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-xs text-gray-500 mb-1">Total Slots</p>
              <p className="text-3xl font-bold text-gray-800">
                {totalSlots || bunk.totalSlots}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {availableSlots} available now
              </p>
            </div>
          </div>
        </div>

        {/* Success message */}
        {bookingSuccess && (
          <div className="mb-4 bg-green-50 border-l-4 border-green-500 p-4 rounded">
            <p className="text-green-800 text-sm font-semibold">
              {bookingSuccess}
            </p>
          </div>
        )}

        {/* Slot stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Total</p>
            <p className="text-2xl font-bold text-gray-800">
              {totalSlots || bunk.totalSlots}
            </p>
          </div>
          <div className="bg-white rounded-xl shadow p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Available</p>
            <p className="text-2xl font-bold text-green-600">
              {availableSlots}
            </p>
          </div>
          <div className="bg-white rounded-xl shadow p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Booked</p>
            <p className="text-2xl font-bold text-orange-500">
              {bookedSlots}
            </p>
          </div>
          <div className="bg-white rounded-xl shadow p-4 text-center">
            <p className="text-xs text-gray-500 mb-1">Charging</p>
            <p className="text-2xl font-bold text-blue-500">
              {chargingSlots}
            </p>
          </div>
        </div>

        {/* Slots list */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Available Slots
          </h2>

          {slots.length === 0 ? (
            <p className="text-gray-600 text-sm">
              No slot information available.
            </p>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {slots.map((slot) => (
                <div
                  key={slot.id}
                  className="border-2 border-gray-100 rounded-xl p-4 flex items-center justify-between hover:border-green-300 transition"
                >
                  <div>
                    <p className="text-sm text-gray-500">Slot</p>
                    <p className="text-xl font-bold text-gray-800">
                      {slot.slotNumber}
                    </p>
                    <span
                      className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadge(
                        slot.status
                      )}`}
                    >
                      {slot.status.toUpperCase()}
                    </span>
                  </div>

                  <button
                    disabled={slot.status !== "available"}
                    onClick={() => handleBookSlot(slot)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold ${
                      slot.status === "available"
                        ? "bg-green-500 hover:bg-green-600 text-white"
                        : "bg-gray-200 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    {slot.status === "available"
                      ? "Book Slot"
                      : slot.status === "booked"
                      ? "Booked"
                      : "Charging"}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BunkDetails;
