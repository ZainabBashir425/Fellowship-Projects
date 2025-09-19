import React, { useState } from "react";
import { initialUsers } from "./data/users"; // runtime value
import type { User } from "./data/users";
import Card from "./components/Card";
import SearchBar from "./components/SearchBar";
import Dropdown from "./components/Dropdown";
import Button from "./components/Button";

const App: React.FC = () => {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("");

  const [showDialog, setShowDialog] = useState(false);
  const [newUserData, setNewUserData] = useState({
    name: "",
    role: "",
    email: "",
  });

  const handleToggleFavorite = (id: number) => {
    setUsers(prev =>
      prev.map(user =>
        user.id === id ? { ...user, favorite: !user.favorite } : user
      )
    );
  };

  const handleOpenDialog = () => {
    setNewUserData({ name: "", role: "", email: "" });
    setShowDialog(true);
  };

const handleAddUser = () => {
    if (!newUserData.name || !newUserData.role || !newUserData.email) {
      alert("Please fill all fields");
      return;
    }

    const randomAvatarIndex = Math.floor(Math.random() * 70) + 1;

    const newUser: User = {
      id: users.length + 1,
      name: newUserData.name,
      role: newUserData.role,
      email: newUserData.email,
      avatar: `https://i.pravatar.cc/150?img=${randomAvatarIndex}`,
      favorite: false,
    };

    setUsers([...users, newUser]);
    setShowDialog(false);
  };

  // Filter
  let filteredUsers = users.filter(u =>
    [u.name.toLowerCase(), u.role.toLowerCase()].some(field =>
      field.includes(searchTerm.toLowerCase())
    )
  );

  // Sort
  if (sortOption === "name-asc") {
    filteredUsers = filteredUsers.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  } else if (sortOption === "name-desc") {
    filteredUsers = filteredUsers.sort((a, b) =>
      b.name.localeCompare(a.name)
    );
  } else if (sortOption === "role") {
    filteredUsers = filteredUsers.sort((a, b) =>
      a.role.localeCompare(b.role)
    );
  }

  // Favorited on top
  filteredUsers = [
    ...filteredUsers.filter(u => u.favorite),
    ...filteredUsers.filter(u => !u.favorite),
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-600 mb-6 text-center">Team Directory</h1>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
        <SearchBar
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
        <Dropdown value={sortOption} onChange={e => setSortOption(e.target.value)} />
        <Button onClick={handleOpenDialog} className="w-full mb-4 md:w-auto min-w-30">
          Add User
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredUsers.length!==0 ? filteredUsers.map(user => (
          <Card
            key={user.id}
            user={user}
            onToggleFavorite={handleToggleFavorite}
          />
        )): <div className="text-center text-blue-500 col-span-full">No users found</div>}
      </div>
      {showDialog && (
        <div className="fixed inset-0 flex items-center justify-center bg-transparent bg-opacity-50">
          <div className="bg-white p-6 rounded shadow-md w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Add New User</h2>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Name"
                value={newUserData.name}
                onChange={e =>
                  setNewUserData({ ...newUserData, name: e.target.value })
                }
                className="w-full px-3 py-2 border rounded"
              />
              <input
                type="text"
                placeholder="Role"
                value={newUserData.role}
                onChange={e =>
                  setNewUserData({ ...newUserData, role: e.target.value })
                }
                className="w-full px-3 py-2 border rounded"
              />
              <input
                type="email"
                placeholder="Email"
                value={newUserData.email}
                onChange={e =>
                  setNewUserData({ ...newUserData, email: e.target.value })
                }
                className="w-full px-3 py-2 border rounded"
              />
            </div>
            <div className="flex justify-end mt-6 space-x-2">
              <Button
                onClick={() => setShowDialog(false)}
                className="bg-gray-400 hover:bg-gray-500"
              >
                Cancel
              </Button>
              <Button onClick={handleAddUser}>Add</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
