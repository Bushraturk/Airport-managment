import React, { useState, useContext } from "react";
import { UserContext } from "../context/UserContext";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";



const UserForm = () => {
  const { addUser } = useContext(UserContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) {
      alert("Please fill all fields!");
      return;
    }

    // Add user to context
    addUser({ name, email });

    // Reset form
    setName("");
    setEmail("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 px-4">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-6">
          Add New User
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          <Input
            label="Name"
            type="text"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <Input
            label="Email"
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Button label="Add User" type="submit" className="w-full" />
        </form>
      </div>
    </div>
  );
};

export default UserForm;
