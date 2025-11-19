import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { TicketContext } from '../context/TicketContext';

const TicketForm = () => {
  const { addTicket } = useContext(TicketContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [passengerName, setPassengerName] = useState('');
  const [email, setEmail] = useState('');
  const [flightNumber, setFlightNumber] = useState('');
  const [airline, setAirline] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [departure, setDeparture] = useState('');
  const [price, setPrice] = useState('');

  // If user navigated from Flights with a selected flight, prefill form
  useEffect(() => {
    const flight = location?.state?.flight;
    if (flight) {
      setFlightNumber(flight.flightNumber || '');
      setAirline(flight.airline || '');
      setFrom(flight.from || '');
      setTo(flight.to || '');
      setDeparture(flight.departure || '');
      setPrice(flight.price ? String(flight.price) : '');
    }
  }, [location]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!passengerName || !email || !flightNumber) {
      alert('Please fill passenger name, email and flight number');
      return;
    }

    const ticket = {
      passengerName,
      email,
      flightNumber,
      airline,
      from,
      to,
      departure,
      price: price ? Number(price) : 0,
      bookedAt: new Date().toISOString(),
    };

    addTicket(ticket);
    alert('Ticket added');
    navigate('/tickets');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 px-4 py-8">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-4 text-gray-900 dark:text-white">Create Ticket</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Passenger Name" value={passengerName} onChange={(e) => setPassengerName(e.target.value)} />
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input label="Flight Number" value={flightNumber} onChange={(e) => setFlightNumber(e.target.value)} />
          <Input label="Airline" value={airline} onChange={(e) => setAirline(e.target.value)} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="From" value={from} onChange={(e) => setFrom(e.target.value)} />
            <Input label="To" value={to} onChange={(e) => setTo(e.target.value)} />
          </div>
          <Input label="Departure (datetime)" value={departure} onChange={(e) => setDeparture(e.target.value)} placeholder="2025-11-20 10:00" />
          <Input label="Price" type="number" value={price} onChange={(e) => setPrice(e.target.value)} />

          <div className="pt-2">
            <Button type="submit" label="Add Ticket" className="w-full" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default TicketForm;
