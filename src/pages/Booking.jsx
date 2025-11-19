


import React from "react";

const Booking = () => {
  return (
    // Full Page Wrapper + Light Background
    <div className="min-h-screen w-full bg-gray-100 justify-center px-4 py-10">
      
      {/* Page Title Section */}
      <div className="max-w-7xl mx-auto mb-10">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
          ✈️ Book Your Flight
        </h1>
        <p className="text-gray-600 mt-2">
          Fill out the details below to complete your booking.
        </p>
      </div>

      {/* Full Responsive Form Container */}
      <div className="max-w-7xl mx-auto bg-white p-8 rounded-2xl shadow-xl">

        {/* Grid for Form — 2 Columns on Desktop */}
        <form className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Passenger Name */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Passenger Name
            </label>
            <input
              type="text"
              placeholder="Enter full name"
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter email"
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          {/* Flight Date */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Flight Date
            </label>
            <input
              type="date"
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          {/* Destination */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Destination
            </label>
            <select
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            >
              <option>Select destination</option>
              <option>Dubai</option>
              <option>Turkey</option>
              <option>Jeddah</option>
              <option>London</option>
            </select>
          </div>

          {/* Full Row Textarea */}
          <div className="md:col-span-2">
            <label className="block text-gray-700 font-medium mb-1">
              Additional Notes
            </label>
            <textarea
              rows="4"
              placeholder="Any special instruction..."
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          {/* Full Row Button */}
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 text-lg font-semibold rounded-xl hover:bg-blue-700 transition"
            >
              Confirm Booking
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Booking;
