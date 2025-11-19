import React, { useState, useContext } from "react";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { TicketContext } from "../context/TicketContext";
import { useNavigate } from 'react-router-dom';


const Flights = () => {
  // ---------- Flights loaded from mock REST endpoint ----------
  // We fetch `public/flights.json` (served by Vite) to simulate a REST API.
  const [flightsData, setFlightsData] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetch('/flights.json')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch flights');
        return res.json();
      })
      .then((data) => {
        if (mounted) setFlightsData(data);
      })
      .catch((err) => {
        console.error(err);
        if (mounted) setError(err.message || 'Error loading flights');
      })
      .finally(() => mounted && setLoading(false));

    return () => {
      mounted = false;
    };
  }, []);

  // ---------- Component state ----------
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [passengerName, setPassengerName] = useState("");
  const [email, setEmail] = useState("");

  // Use TicketContext to persist booked tickets across the app
  const { tickets, addTicket } = useContext(TicketContext);

  // Booking handler: validate and add a booked ticket
  const handleBooking = () => {
    if (!passengerName || !email || !selectedFlight) {
      alert("Please fill all fields and select a flight!");
      return;
    }

    const ticket = {
      ...selectedFlight,
      passengerName,
      email,
      bookedAt: new Date().toISOString(),
    };

    // Persist ticket in global TicketContext
    addTicket(ticket);
    alert(`Ticket booked for ${passengerName} on ${selectedFlight.flightNumber}!`);

    // Reset form fields (tickets are now stored in context)
    setSelectedFlight(null);
    setPassengerName("");
    setEmail("");
  };

  const navigate = useNavigate();

  // Navigate to ticket form with prefilled flight data
  const goToTicketForm = (flight) => {
    navigate('/tickets/new', { state: { flight } });
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">Available Flights</h1>

      {/*
        Responsive flights view:
        - On medium+ screens show a full table for quick scanning
        - On small screens show stacked rows for easier tapping
      */}

      {loading && <p className="text-center text-gray-600 dark:text-gray-300 mb-6">Loading flights...</p>}
      {error && <p className="text-center text-red-500 mb-6">Error: {error}</p>}

      {/* ---------- Small screens: simple list rows (no Card component) ---------- */}
      <div className="space-y-0 mb-8 md:hidden">
        {flightsData.map((f) => (
          <div
            key={f.id}
            className={`border-b last:border-b-0 px-4 py-3 bg-white dark:bg-gray-800 ${selectedFlight?.id === f.id ? 'bg-blue-50 dark:bg-blue-900/40' : ''}`}
          >
            <div className="flex justify-between items-start">
              <div onClick={() => setSelectedFlight(f)} className="flex-1">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{f.flightNumber} — {f.airline}</h2>
                <p className="text-sm text-gray-600 dark:text-gray-300">{f.from} → {f.to}</p>
                <p className="text-sm text-gray-600 dark:text-gray-300">{f.departure} • Gate {f.gate}</p>
              </div>
              <div className="text-right flex flex-col items-end gap-2">
                <p className="text-gray-900 dark:text-white font-bold">${f.price}</p>
                <p className={`text-sm ${f.status === 'Cancelled' ? 'text-red-500' : 'text-green-600'}`}>{f.status}</p>
                <Button label="Book" size="sm" variant="primary" onClick={() => goToTicketForm(f)} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ---------- Medium+ screens: table ---------- */}
      <div className="hidden md:block mb-8">
        <div className="overflow-x-auto rounded-lg shadow-md bg-white dark:bg-gray-800">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Flight</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">From → To</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Departure</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Arrival</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Gate</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Status</th>
                <th className="px-4 py-3 text-right text-sm font-medium text-gray-500">Price</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {flightsData.map((f) => (
                <tr
                  key={f.id}
                  className={`hover:bg-gray-50 dark:hover:bg-gray-900 cursor-pointer ${selectedFlight?.id === f.id ? 'bg-blue-50 dark:bg-blue-900/40' : ''}`}
                >
                  <td onClick={() => setSelectedFlight(f)} className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 dark:text-white">{f.flightNumber} — {f.airline}</td>
                  <td onClick={() => setSelectedFlight(f)} className="px-4 py-3 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">{f.from} → {f.to}</td>
                  <td onClick={() => setSelectedFlight(f)} className="px-4 py-3 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">{f.departure}</td>
                  <td onClick={() => setSelectedFlight(f)} className="px-4 py-3 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">{f.arrival}</td>
                  <td onClick={() => setSelectedFlight(f)} className="px-4 py-3 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">{f.gate}</td>
                  <td onClick={() => setSelectedFlight(f)} className={`px-4 py-3 whitespace-nowrap text-sm ${f.status === 'Cancelled' ? 'text-red-500' : 'text-green-600'}`}>{f.status}</td>
                  <td onClick={() => setSelectedFlight(f)} className="px-4 py-3 whitespace-nowrap text-sm text-right text-gray-900 dark:text-white">${f.price}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-right">
                    <Button label="Book" size="sm" variant="primary" onClick={() => goToTicketForm(f)} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      




    </div>
  );
};

export default Flights;
