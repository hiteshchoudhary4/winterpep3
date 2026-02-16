import React, { useState, useEffect } from 'react';

// Custom Hook: useUserSearch
const useUserSearch = (initialUsers) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredUsers, setFilteredUsers] = useState(initialUsers);

  useEffect(() => {
    const results = initialUsers.filter(user =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredUsers(results);
  }, [searchTerm, initialUsers]);

  return { searchTerm, setSearchTerm, filteredUsers };
};

// Component: UserDirectory
const UserDirectory = () => {
  // Mock Data
  const MOCK_USERS = [
    { id: 1, name: 'Alice Johnson' },
    { id: 2, name: 'Bob Smith' },
    { id: 3, name: 'Charlie Brown' },
    { id: 4, name: 'Diana Prince' },
    { id: 5, name: 'Evan Wright' },
    { id: 6, name: 'Fiona Gallagher' },
  ];

  const { searchTerm, setSearchTerm, filteredUsers } = useUserSearch(MOCK_USERS);

  return (
    <div className="problem-container">
      <h3>Problem 1: User Search</h3>
      <input
        type="text"
        placeholder="Search users..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="input-field"
      />
      <div className="user-list">
        <ul>
          {filteredUsers.map(user => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      </div>
      <p>Total Users: {filteredUsers.length}</p>
    </div>
  );
};

export default UserDirectory;
