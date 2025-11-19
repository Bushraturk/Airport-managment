
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Button from "../components/ui/Button";



const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Simulate login (replace with backend call in real app)
    if (email === "test@example.com" && password === "password") {
      login({ email }); // Update context
      navigate("/dashboard"); // Redirect after login
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-100 dark:bg-gray-900 px-4">

      {/* Form Container */}
      <div className="bg-white text-black dark:bg-gray-800 w-full max-w-md p-8 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700">

        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-black dark:text-black mb-6">
          "Welcome Back "✈️
        </h2>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email Input */}
          <div className="flex flex-col">
            <label htmlFor="email" className="text-gray-700 dark:text-gray-300 text-sm font-semibold mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="shadow-sm border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            />
          </div>

          {/* Password Input */}
          <div className="flex flex-col">
            <label htmlFor="password" className="text-gray-700 dark:text-gray-300 text-sm font-semibold mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="shadow-sm border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            />
          </div>

          {/* Buttons & Links */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-3">
            <Button type="submit" label="Sign In" className="w-full sm:w-auto px-6 py-2" />

            <Link
              to="/register"
              className="text-blue-500 hover:underline text-sm font-semibold"
            >
              Don't have an account? Register
            </Link>
          </div>

        </form>
      </div>

    </div>
  );
};

export default Login;



