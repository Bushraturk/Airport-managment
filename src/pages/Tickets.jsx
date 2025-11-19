import React, { useContext } from 'react';
import { TicketContext } from '../context/TicketContext';
import Button from '../components/ui/Button';

const Tickets = () => {
  const { tickets, deleteTicket } = useContext(TicketContext);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Tickets</h1>
      {tickets.length === 0 ? (
        <p>No tickets found.</p>
      ) : (
        <div className="space-y-4">
          {tickets.map((ticket) => (
            <div key={ticket.id} className="p-4 border rounded-lg bg-white dark:bg-gray-800">
              <div className="flex items-center justify-between gap-4">
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 dark:text-white">{ticket.passengerName} — {ticket.flightNumber}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{ticket.airline} | {ticket.from} → {ticket.to}</p>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mt-2">Contact: {ticket.email}</p>
                </div>
                <div className="text-right flex flex-col items-end gap-2">
                  <p className="font-bold text-gray-900 dark:text-white">${ticket.price ?? 0}</p>
                  <p className="text-xs text-gray-500">{ticket.bookedAt ? new Date(ticket.bookedAt).toLocaleString() : ''}</p>
                  <Button label="Delete" variant="danger" size="sm" onClick={() => deleteTicket(ticket.id)} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Tickets;
