import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Dashboard from '../pages/Dashboard';
import NotFound from '../pages/NotFound';
import SplashScreen from '../components/splash/SplashScreen';
import Booking from '../pages/Booking';
import Flights from '../pages/Flights';
import TicketForm from '../pages/TicketForm';
import Tickets from '../pages/Tickets';
import UserForm from '../pages/UserForm';
import Users from '../pages/Users';
import ProtectedRoute from './ProtectedRoute';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<SplashScreen />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/flights" element={<Flights />} />
        <Route path="/tickets/new" element={<TicketForm />} />
        <Route path="/tickets" element={<Tickets />} />
        <Route path="/users/new" element={<UserForm />} />
        <Route path="/users" element={<Users />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
