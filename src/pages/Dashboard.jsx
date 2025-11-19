import React from "react";
import { Plane, Users, Ticket, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="p-6">

      {/* ================================
          HERO / INTRO SECTION
      ================================= */}
      <div className="bg-blue-600 text-white p-8 rounded-xl shadow-md mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold">Welcome to Your Dashboard ✈️</h1>
        <p className="mt-3 text-lg sm:text-xl opacity-90">
          Manage flights, users, bookings and explore all system features easily.
        </p>

        {/* Button → Flights Page */}
        <Link
          to="/flights"
          className="inline-block mt-6 bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-100 transition"
        >
          View Available Flights
        </Link>
      </div>

      {/* ================================
          STAT CARDS
      ================================= */}
      <h2 className="text-2xl font-bold mb-4">Overview</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Total Flights */}
        <div className="bg-white shadow-md p-5 rounded-xl flex items-center gap-4 hover:shadow-xl transition">
          <div className="bg-blue-100 p-4 rounded-full">
            <Plane className="text-blue-600" size={30} />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Total Flights</p>
            <h2 className="text-2xl font-bold">12</h2>
          </div>
        </div>

        {/* Total Users */}
        <div className="bg-white shadow-md p-5 rounded-xl flex items-center gap-4 hover:shadow-xl transition">
          <div className="bg-green-100 p-4 rounded-full">
            <Users className="text-green-600" size={30} />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Total Users</p>
            <h2 className="text-2xl font-bold">25</h2>
          </div>
        </div>

        {/* Total Bookings */}
        <div className="bg-white shadow-md p-5 rounded-xl flex items-center gap-4 hover:shadow-xl transition">
          <div className="bg-orange-100 p-4 rounded-full">
            <Ticket className="text-orange-600" size={30} />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Total Bookings</p>
            <h2 className="text-2xl font-bold">40</h2>
          </div>
        </div>
      </div>

      {/* ================================
          QUICK ACTION BUTTONS
      ================================= */}
      <h2 className="text-xl font-semibold mt-10 mb-4">Quick Actions</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Manage Flights */}
        <Link
          to="/flights"
          className="bg-blue-600 text-white p-5 rounded-xl flex justify-between items-center hover:bg-blue-700 transition"
        >
          <span>Manage Flights</span>
          <ArrowRight />
        </Link>

        {/* View Users */}
        <Link
          to="/users"
          className="bg-green-600 text-white p-5 rounded-xl flex justify-between items-center hover:bg-green-700 transition"
        >
          <span>View Users</span>
          <ArrowRight />
        </Link>

        {/* Book Tickets */}
        <Link
          to="/tickets/new"
          className="bg-orange-600 text-white p-5 rounded-xl flex justify-between items-center hover:bg-orange-700 transition"
        >
          <span>Book Ticket</span>
          <ArrowRight />
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;





