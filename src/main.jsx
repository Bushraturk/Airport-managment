import React from 'react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { UserProvider } from './context/UserContext.jsx';
import { TicketProvider } from './context/TicketContext.jsx';
import './style/global.css';

createRoot(document.getElementById('root')).render(    
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <UserProvider>
          <TicketProvider>
            <App />
          </TicketProvider>
        </UserProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
