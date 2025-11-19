import React, { useContext } from 'react';
import { UserContext } from '../context/UserContext';

const Users = () => {
  const { users } = useContext(UserContext);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Users</h1>
      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <ul>
          {users.map((user, index) => (
            <li key={index}>{user.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Users;


