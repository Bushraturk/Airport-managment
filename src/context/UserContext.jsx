import React, { createContext, useState, useEffect } from 'react';

const UserContext = createContext();

const USERS_KEY = 'app_users_v1';

const UserProvider = ({ children }) => {
  const [users, setUsers] = useState(() => {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      console.warn('Failed to parse users from localStorage', e);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    } catch (e) {
      console.warn('Failed to save users to localStorage', e);
    }
  }, [users]);

  const addUser = (user) => {
    const withId = user.id ? user : { ...user, id: Date.now() };
    setUsers((prev) => [...prev, withId]);
  };

  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const value = {
    users,
    addUser,
    deleteUser,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

export { UserContext, UserProvider };


// import React, { createContext, useState } from "react";

// // Create UserContext
// export const UserContext = createContext();

// // Provider component
// export const UserProvider = ({ children }) => {
//   const [users, setUsers] = useState([]); // Stores all user data

//   // Add new user
//   const addUser = (user) => {
//     setUsers([...users, user]);
//   };

//   return (
//     <UserContext.Provider value={{ users, addUser }}>
//       {children}
//     </UserContext.Provider>
//   );
// };

