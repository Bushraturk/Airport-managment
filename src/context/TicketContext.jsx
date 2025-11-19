import React, { createContext, useState, useEffect } from 'react';

const TicketContext = createContext();

const TICKETS_KEY = 'app_tickets_v1';

const TicketProvider = ({ children }) => {
  // Initialize from localStorage when available
  const [tickets, setTickets] = useState(() => {
    try {
      const raw = localStorage.getItem(TICKETS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      console.warn('Failed to parse tickets from localStorage', e);
      return [];
    }
  });

  // Persist to localStorage whenever tickets change
  useEffect(() => {
    try {
      localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets));
    } catch (e) {
      console.warn('Failed to save tickets to localStorage', e);
    }
  }, [tickets]);

  // Add a ticket; ensure it has a stable `id`
  const addTicket = (ticket) => {
    const withId = ticket.id ? ticket : { ...ticket, id: Date.now() };
    setTickets((prev) => [...prev, withId]);
  };

  // Delete a ticket by id
  const deleteTicket = (id) => {
    setTickets((prev) => prev.filter((t) => t.id !== id));
  };

  const value = {
    tickets,
    addTicket,
    deleteTicket,
  };

  return (
    <TicketContext.Provider value={value}>
      {children}
    </TicketContext.Provider>
  );
};

export { TicketContext, TicketProvider };
